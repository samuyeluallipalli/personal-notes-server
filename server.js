require('dotenv').config();

const http = require('http');
const fs = require('fs');

const PORT = process.env.PORT || 3000;


// Function to read notes
async function readNotes() {

    try {

        const data = await fs.promises.readFile(
            'notes.txt',
            'utf8'
        );

        return data;

    } catch (error) {

        return 'No notes found.';
    }
}


// Function to add note
async function addNote(note) {

    try {

        await fs.promises.appendFile(
            'notes.txt',
            `\n${note}`
        );

        return 'Note added successfully!';

    } catch (error) {

        return 'Error adding note.';
    }
}


// Create server
const server = http.createServer(async (req, res) => {

    res.setHeader('Content-Type', 'text/plain');


    // Route: /notes
    if (req.url === '/notes') {

        const notes = await readNotes();

        res.writeHead(200);

        res.end(notes);
    }


    // Route: /add
    else if (req.url === '/add') {

        const message = await addNote(
            'New note added on ' +
            new Date().toLocaleDateString()
        );

        res.writeHead(200);

        res.end(message);
    }


    // 404 Route
    else {

        res.writeHead(404);

        res.end('404 - Page not found');
    }
});


// Start server
server.listen(PORT, () => {

    console.log(`Server running at http://localhost:${PORT}`);

    console.log('GET /notes  -> Read notes');

    console.log('GET /add    -> Add note');
});