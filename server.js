const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'toko_roti'
});
db.connect((err) => {

    if(err){
        console.log(err);
        return;
    }

    console.log('Database berhasil terkoneksi');
});

app.get('/roti', (req,res)=>{

    const query = 'SELECT * FROM roti';

    db.query(query,(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

app.post('/roti', (req, res) => {

    const { nama_roti, harga } = req.body;

    const query =
    'INSERT INTO roti (nama_roti, harga) VALUES (?, ?)';

    db.query(
        query,
        [nama_roti, harga],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: 'Roti berhasil ditambahkan'
            });

        }
    );
});

app.put('/roti/:id', (req, res) => {

    const id = req.params.id;

    const { nama_roti, harga } = req.body;

    const query =
    'UPDATE roti SET nama_roti = ?, harga = ? WHERE id = ?';

    db.query(
        query,
        [nama_roti, harga, id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: 'Data roti berhasil diubah'
            });

        }
    );
});

app.delete('/roti/:id', (req, res) => {

    const id = req.params.id;

    const query = 'DELETE FROM roti WHERE id = ?';

    db.query(query, [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: 'Data roti berhasil dihapus'
        });

    });

});

const PORT = 3000;

app.listen(PORT, ()=>{

    console.log(`Server berjalan di port ${PORT}`);

});