const db = require('../config/database');

const registerToEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Cek apakah event exists dan masih ada kuota
        const [events] = await db.query(
            `SELECT e.*, 
                    COUNT(r.id) as registered_count
             FROM events e
             LEFT JOIN registrations r ON e.id = r.event_id AND r.status = 'confirmed'
             WHERE e.id = ?
             GROUP BY e.id`,
            [id]
        );

        if (events.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event tidak ditemukan'
            });
        }

        const event = events[0];
        
        // Cek kuota
        if (event.registered_count >= event.max_participants) {
            return res.status(400).json({
                success: false,
                message: 'Event sudah penuh'
            });
        }

        // Cek apakah user sudah terdaftar
        const [existingRegistrations] = await db.query(
            'SELECT id FROM registrations WHERE user_id = ? AND event_id = ?',
            [userId, id]
        );

        if (existingRegistrations.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Anda sudah terdaftar di event ini'
            });
        }

        // Tambah registrasi
        await db.query(
            'INSERT INTO registrations (user_id, event_id) VALUES (?, ?)',
            [userId, id]
        );

        // Update current_participants
        await db.query(
            'UPDATE events SET current_participants = current_participants + 1 WHERE id = ?',
            [id]
        );

        res.status(201).json({
            success: true,
            message: 'Berhasil mendaftar ke event'
        });
    } catch (error) {
        console.error('Register to event error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

const cancelRegistration = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        // Cek apakah registrasi exists
        const [result] = await db.query(
            'DELETE FROM registrations WHERE user_id = ? AND event_id = ?',
            [userId, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Registrasi tidak ditemukan'
            });
        }

        // Update current_participants
        await db.query(
            'UPDATE events SET current_participants = GREATEST(current_participants - 1, 0) WHERE id = ?',
            [id]
        );

        res.json({
            success: true,
            message: 'Registrasi berhasil dibatalkan'
        });
    } catch (error) {
        console.error('Cancel registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

const getEventParticipants = async (req, res) => {
    try {
        const { id } = req.params;

        const [participants] = await db.query(`
            SELECT u.id, u.name, u.email, r.registered_at
            FROM registrations r
            JOIN users u ON r.user_id = u.id
            WHERE r.event_id = ? AND r.status = 'confirmed'
            ORDER BY r.registered_at DESC
        `, [id]);

        res.json({
            success: true,
            data: participants
        });
    } catch (error) {
        console.error('Get participants error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

module.exports = {
    registerToEvent,
    cancelRegistration,
    getEventParticipants
};