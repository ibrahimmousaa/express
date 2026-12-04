const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const USERS_FILE = path.join(__dirname, 'users.json');

app.use(express.json());

async function readUsers() {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
}

async function writeUsers(users) {
    await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2));
}

// 1. Add a user: POST /user
app.post('/user', async (req, res) => {
    try {
        const { name, age, email } = req.body;

        if (!name || age === undefined || !email) {
            return res.status(400).json({
                message: 'Name, age and email are required.'
            });
        }

        const users = await readUsers();
        const emailExists = users.some(user => user.email.toLowerCase() === String(email).toLowerCase());

        if (emailExists) {
            return res.json({ message: 'Email already exists.' });
        }

        const nextId = users.reduce((max, user) => Math.max(max, Number(user.id) || 0), 0) + 1;
        users.push({ id: nextId, name, age: Number(age), email });

        await writeUsers(users);
        return res.json({ message: 'User added successfully.' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// 2. Update a user: PATCH /user/:id
app.patch('/user/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const users = await readUsers();
        const user = users.find(item => Number(item.id) === id);

        if (!user) {
            return res.json({ message: 'User ID not found.' });
        }

        const { name, age, email } = req.body;

        if (email !== undefined) {
            const emailExists = users.some(item =>
                Number(item.id) !== id &&
                item.email.toLowerCase() === String(email).toLowerCase()
            );

            if (emailExists) {
                return res.json({ message: 'Email already exists.' });
            }
        }

        if (name !== undefined) user.name = name;
        if (age !== undefined) user.age = Number(age);
        if (email !== undefined) user.email = email;

        await writeUsers(users);
        return res.json({ message: 'User updated successfully.' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// 3. Delete a user by ID: DELETE /user/:id
// Also accepts the ID from the request body or query string: DELETE /user
app.delete('/user/:id?', async (req, res) => {
    try {
        const rawId = req.params.id ?? req.body?.id ?? req.query.id;
        const id = Number(rawId);

        if (!rawId || !Number.isInteger(id)) {
            return res.status(400).json({ message: 'A valid user ID is required.' });
        }

        const users = await readUsers();
        const index = users.findIndex(user => Number(user.id) === id);

        if (index === -1) {
            return res.json({ message: 'User ID not found.' });
        }

        users.splice(index, 1);
        await writeUsers(users);

        return res.json({ message: 'User deleted successfully.' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// 4. Get a user by name: GET /user/getByName?name=ali
app.get('/user/getByName', async (req, res) => {
    try {
        const name = req.query.name;
        if (!name) {
            return res.status(400).json({ message: 'Name query parameter is required.' });
        }

        const users = await readUsers();
        const user = users.find(item =>
            item.name.toLowerCase() === String(name).toLowerCase()
        );

        if (!user) {
            return res.json({ message: 'User name not found.' });
        }

        return res.json(user);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// 5. Get all users: GET /user
app.get('/user', async (req, res) => {
    try {
        const users = await readUsers();
        return res.json(users);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// 6. Filter users by minimum age: GET /user/filter?minAge=25
app.get('/user/filter', async (req, res) => {
    try {
        const minAge = Number(req.query.minAge);

        if (req.query.minAge === undefined || !Number.isFinite(minAge)) {
            return res.status(400).json({ message: 'A valid minAge query parameter is required.' });
        }

        const users = await readUsers();
        const filteredUsers = users.filter(user => Number(user.age) >= minAge);

        if (filteredUsers.length === 0) {
            return res.json({ message: 'no user found' });
        }

        return res.json(filteredUsers);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

// 7. Get a user by ID: GET /user/:id
app.get('/user/:id', async (req, res) => {
    try {
        const id = Number(req.params.id);
        const users = await readUsers();
        const user = users.find(item => Number(item.id) === id);

        if (!user) {
            return res.json({ message: 'User not found.' });
        }

        return res.json(user);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
