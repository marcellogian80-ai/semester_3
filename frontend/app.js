const API_URL = 'http://localhost:3000/roti';

async function tampilkanRoti() {

    try {

        const response =
            await fetch(API_URL);

        const data =
            await response.json();

        let html = '';

        data.forEach(roti => {

            html += `
            <div class="roti-item">

                <strong>${roti.nama_roti}</strong>
                - Rp${roti.harga}

                <br><br>

                <button
                onclick="editRoti(
                ${roti.id},
                '${roti.nama_roti}',
                ${roti.harga}
                )">

                Edit

                </button>

                <button
                onclick="hapusRoti(${roti.id})">

                Hapus

                </button>

            </div>
            `;

        });

        document.getElementById(
            'daftarRoti'
        ).innerHTML = html;

    } catch (error) {

        console.error(error);

    }

}

async function tambahRoti() {

    const nama_roti =
        document.getElementById(
            'nama_roti'
        ).value;

    const harga =
        document.getElementById(
            'harga'
        ).value;

    if (!nama_roti || !harga) {

        alert(
            'Nama roti dan harga wajib diisi'
        );

        return;
    }

    await fetch(API_URL, {

        method: 'POST',

        headers: {
            'Content-Type':
                'application/json'
        },

        body: JSON.stringify({

            nama_roti,
            harga

        })

    });

    resetForm();

    tampilkanRoti();
}

async function hapusRoti(id) {

    if (
        !confirm(
            'Yakin ingin menghapus data ini?'
        )
    ) {
        return;
    }

    await fetch(

        `${API_URL}/${id}`,

        {
            method: 'DELETE'
        }

    );

    tampilkanRoti();
}

function editRoti(
    id,
    nama_roti,
    harga
) {

    document.getElementById(
        'id_roti'
    ).value = id;

    document.getElementById(
        'nama_roti'
    ).value = nama_roti;

    document.getElementById(
        'harga'
    ).value = harga;

    document.getElementById(
        'btnSimpan'
    ).innerText = 'Update Roti';

    document.getElementById(
        'btnBatal'
    ).hidden = false;
}

function batalEdit() {

    resetForm();
}

function resetForm() {

    document.getElementById(
        'id_roti'
    ).value = '';

    document.getElementById(
        'nama_roti'
    ).value = '';

    document.getElementById(
        'harga'
    ).value = '';

    document.getElementById(
        'btnSimpan'
    ).innerText = 'Tambah Roti';

    document.getElementById(
        'btnBatal'
    ).hidden = true;
}

async function simpanData() {

    const id =
        document.getElementById(
            'id_roti'
        ).value;

    if (id) {

        updateRoti(id);

    } else {

        tambahRoti();

    }

}

async function updateRoti(id) {

    const nama_roti =
        document.getElementById(
            'nama_roti'
        ).value;

    const harga =
        document.getElementById(
            'harga'
        ).value;

    await fetch(

        `${API_URL}/${id}`,

        {

            method: 'PUT',

            headers: {
                'Content-Type':
                    'application/json'
            },

            body: JSON.stringify({

                nama_roti,
                harga

            })

        }

    );

    resetForm();

    tampilkanRoti();
}

tampilkanRoti();