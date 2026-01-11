const db = require('../config/database');

const getAllEvents = async (req, res) => {
    try {
        const [events] = await db.query(`
            SELECT e.*, 
                   u.name as organizer_name,
                   COUNT(r.id) as registered_count
            FROM events e
            LEFT JOIN users u ON e.created_by = u.id
            LEFT JOIN registrations r ON e.id = r.event_id AND r.status = 'confirmed'
            GROUP BY e.id
            ORDER BY e.date ASC
        `);

        res.json({
            success: true,
            data: events
        });
    } catch (error) {
        console.error('Get events error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

const getEventById = async (req, res) => {
    try {
        const { id } = req.params;

        const [events] = await db.query(`
            SELECT e.*, 
                   u.name as organizer_name,
                   COUNT(r.id) as registered_count
            FROM events e
            LEFT JOIN users u ON e.created_by = u.id
            LEFT JOIN registrations r ON e.id = r.event_id AND r.status = 'confirmed'
            WHERE e.id = ?
            GROUP BY e.id
        `, [id]);

        if (events.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event tidak ditemukan'
            });
        }

        res.json({
            success: true,
            data: events[0]
        });
    } catch (error) {
        console.error('Get event error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

const createEvent = async (req, res) => {
    try {
        const { title, description, date, time, location, max_participants, image_url } = req.body;
        const userId = req.user.id;

        // Validasi input
        if (!title || !date || !time || !location) {
            return res.status(400).json({
                success: false,
                message: 'Title, date, time, dan location harus diisi'
            });
        }

        const [result] = await db.query(
            `INSERT INTO events 
            (title, description, date, time, location, max_participants, image_url, created_by) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, description, date, time, location, max_participants || 50, image_url || null, userId]
        );

        const [newEvent] = await db.query(
            'SELECT * FROM events WHERE id = ?',
            [result.insertId]
        );

        res.status(201).json({
            success: true,
            message: 'Event berhasil dibuat',
            data: newEvent[0]
        });
    } catch (error) {
        console.error('Create event error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

const updateEvent = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, date, time, location, max_participants, image_url } = req.body;

        // Cek apakah event exists
        const [existingEvents] = await db.query(
            'SELECT id FROM events WHERE id = ?',
            [id]
        );

        if (existingEvents.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event tidak ditemukan'
            });
        }

        await db.query(
            `UPDATE events 
            SET title = ?, description = ?, date = ?, time = ?, 
                location = ?, max_participants = ?, image_url = ?
            WHERE id = ?`,
            [title, description, date, time, location, max_participants, image_url, id]
        );

        const [updatedEvent] = await db.query(
            'SELECT * FROM events WHERE id = ?',
            [id]
        );

        res.json({
            success: true,
            message: 'Event berhasil diperbarui',
            data: updatedEvent[0]
        });
    } catch (error) {
        console.error('Update event error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

const deleteEvent = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query(
            'DELETE FROM events WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Event tidak ditemukan'
            });
        }

        res.json({
            success: true,
            message: 'Event berhasil dihapus'
        });
    } catch (error) {
        console.error('Delete event error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

// Endpoint baru untuk mendapatkan events user
const getUserEvents = async (req, res) => {
    try {
        const userId = req.user.id;

        const [events] = await db.query(`
            SELECT e.*, r.registered_at
            FROM events e
            JOIN registrations r ON e.id = r.event_id
            WHERE r.user_id = ? AND r.status = 'confirmed'
            ORDER BY e.date ASC
        `, [userId]);

        res.json({
            success: true,
            data: events
        });
    } catch (error) {
        console.error('Get user events error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

// Endpoint untuk check registration
const checkRegistration = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const [registrations] = await db.query(
            'SELECT id FROM registrations WHERE user_id = ? AND event_id = ? AND status = "confirmed"',
            [userId, id]
        );

        res.json({
            success: true,
            data: {
                registered: registrations.length > 0
            }
        });
    } catch (error) {
        console.error('Check registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan server'
        });
    }
};

module.exports = {
    getAllEvents,
    getEventById,
    createEvent,
    updateEvent,
    deleteEvent,
    getUserEvents,
    checkRegistration
};