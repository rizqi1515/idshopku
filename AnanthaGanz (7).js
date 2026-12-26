const { jidFromLidMap } = require('./lib/lidmap');
// ganti ke dua //

require('./config');

const {
    BufferJSON,
    WA_DEFAULT_EPHEMERAL,
    generateWAMessageFromContent,
    proto,
    generateWAMessageContent,
    generateWAMessage,
    prepareWAMessageMedia,
    areJidsSameUser,
    getContentType
} = require('@whiskeysockets/baileys');

const axios = require('axios');
const idshopkuStore = require('./lib/idshopku-store');
const FileType = require('file-type');
const fetch = require('node-fetch');
const crypto = require('crypto');
const fs = require('fs');
const { sizeFormatter } = require("human-readable");
const format = sizeFormatter();
const os = require('os');
const { exec } = require("child_process");
const path = require('path');
const speed = require('performance-now');
const util = require('util');
const chalk = require('chalk');
const moment = require('moment-timezone');
const QRCode = require('qrcode');

const {
    clockString,
    getTime,
    isUrl,
    sleep,
    runtime,
    fetchJson,
    getBuffer,
    jsonformat,
    reSize,
    generateProfilePicture,
    getRandom
} = require('./lib/myfunc');

// ZONA WAKTU WIB
const TIMEZONE = 'Asia/Jakarta';

// JAM SEKARANG
const jam = moment().tz(TIMEZONE).format('HH:mm:ss');

// TANGGAL HARI INI
const hariini = moment()
    .tz(TIMEZONE)
    .locale('id')
    .format('dddd, DD MMMM YYYY');

// JAM FORMAT WIB
const time1 = moment()
    .tz(TIMEZONE)
    .format('HH:mm:ss');

const ms = toMs = require('ms');

const { color, bgcolor } = require('./lib/color');

const { getHarga } = require('./SETTING/GET_API/getHarga');
const { getProduk } = require('./SETTING/GET_API/getpro');
const { getPasca } = require('./SETTING/GET_API/getPasca');



// AMBIL IP SERVER
let http = require('http');

http.get({
    host: 'api.ipify.org',
    port: 80,
    path: '/'
}, function (resp) {
    resp.on('data', function (ip) {
        global.ipserver = ip.toString();
    });
}).on('error', function (err) {
    console.log('[ IP SERVER ERROR ]', err.message);
});


module.exports = AnanthaGanz = async (AnanthaGanz, m, chatUpdate, store, db_respon_list) => {
    try {
        var body = (
            m.mtype === 'conversation' ? m.message.conversation :
                m.mtype === 'imageMessage' ? m.message.imageMessage?.caption :
                    m.mtype === 'videoMessage' ? m.message.videoMessage?.caption :
                        m.mtype === 'extendedTextMessage' ? m.message.extendedTextMessage?.text :
                            m.mtype === 'buttonsResponseMessage' ? m.message.buttonsResponseMessage?.selectedButtonId :
                                m.mtype === 'listResponseMessage' ? m.message.listResponseMessage?.singleSelectReply?.selectedRowId :
                                    m.mtype === 'InteractiveResponseMessage' ? (() => { try { return JSON.parse(m.message.interactiveResponseMessage?.nativeFlowResponseMessage?.paramsJson || '{}')?.id; } catch { return ''; } })() :
                                        m.mtype === 'templateButtonReplyMessage' ? m.message.templateButtonReplyMessage?.selectedId :
                                            m.mtype === 'messageContextInfo' ?
                                                m.message.buttonsResponseMessage?.selectedButtonId ||
                                                m.message.listResponseMessage?.singleSelectReply?.selectedRowId ||
                                                m.text :
                                                (m.text || '')
        );
        body = typeof body === 'string' ? body : (typeof m.text === 'string' ? m.text : '');
        const chath = body.toLowerCase();

        var budy = (typeof m.text == 'string' ? m.text : (body || ''));
        global.prefix = prefa ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi.test(body) ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0] : "" : prefa ?? global.prefix;
        var args = (body || '').trim().split(/ +/).slice(1);
        args = args.concat(['', '', '', '', '', '']);
        const { type, quotedMsg, mentioned, now, fromMe } = m;
        const isCmd = body.startsWith(prefix);
        const command = body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase();

        const pushname = m.pushName || "No Name";
        const botNumber = idshopkuStore.getBotNumber() || global.botNumber;
        let rawSender = m.sender || (m.isGroup ? (m.key.participant ? m.key.participant : m.participant) : m.key.remoteJid);
        const sender = jidFromLidMap(m.chat, rawSender) || rawSender;

const dengan_nolv = (sender || '').split('@')[0].replace('62', '0');
const isOwner = idshopkuStore.isAdminNumber(sender);
        
        const itsMe = m.sender == botNumber ? true : false
        const text = q = args.join(" ").trim()
        const fatkuns = (m.quoted || m)
        const quoted = (
            fatkuns.mtype == 'buttonsMessage'
        ) ? fatkuns[Object.keys(fatkuns)[1]] : (
            fatkuns.mtype == 'templateMessage' && fatkuns.hydratedTemplate && Object.keys(fatkuns.hydratedTemplate).length > 1
        ) ? fatkuns.hydratedTemplate[Object.keys(fatkuns.hydratedTemplate)[1]] : (
            fatkuns.mtype == 'product'
        ) ? fatkuns[Object.keys(fatkuns)[0]] : (
            m.quoted ? m.quoted : m
        );
        const fkontak = { key: { participant: `0@s.whatsapp.net`, ...(m.chat ? { remoteJid: `status@broadcast` } : {}) }, message: { 'contactMessage': { 'displayName': ownername, 'vcard': `BEGIN:VCARD\nVERSION:3.0\nN:XL;${ownername},;;;\nFN:${ownername}\nitem1.TEL;waid=916909137213:916909137213\nitem1.X-ABLabel:Mobile\nEND:VCARD`, 'jpegThumbnail': "", thumbnail: "", sendEphemeral: true } } }
        const mime = (quoted.msg || quoted).mimetype || ''
        const qmsg = (quoted.msg || quoted)
        const isMedia = /image|video|sticker|audio/.test(mime)
        const from = m.key.remoteJid

        const groupMetadata = m.isGroup ? await AnanthaGanz.groupMetadata(m.chat).catch(e => { }) : ''
        const groupName = m.isGroup ? groupMetadata.subject : ''
        const participants = m.isGroup ? await groupMetadata.participants : ''
        const groupAdmins = m.isGroup ? await participants.filter(v => v.admin !== null).map(v => v.id) : ''
        const groupOwner = m.isGroup ? groupMetadata.owner : ''
        const groupMembers = m.isGroup ? groupMetadata.participants : ''
        const isBotAdmins = m.isGroup ? groupAdmins.includes(botNumber) : false
        const isGroupAdmins = m.isGroup ? groupAdmins.includes(m.sender) : false
        const isAdmins = m.isGroup ? groupAdmins.includes(m.sender) : false

        const mentionUser = [...new Set([...(m.mentionedJid || []), ...(m.quoted ? [m.quoted.sender] : [])])]
        const isNumber = x => typeof x === 'number' && !isNaN(x)

        const reply = (teks) => {
    AnanthaGanz.sendMessage(from, { text: teks }, { quoted: m });
};

if (m.message) {
    AnanthaGanz.readMessages([m.key]);

    const waktuWIB = moment()
        .tz(global.TIMEZONE || 'Asia/Jakarta')
        .format('YYYY-MM-DD HH:mm:ss');

    console.log(
        chalk.black.bgCyan.bold(' [ PESAN ] '),
        chalk.cyan(waktuWIB),
        chalk.white(budy || m.mtype) + '\n' +
        chalk.cyan('=> Dari '),
        chalk.white(pushname),
        chalk.cyan(dengan_nolv) + '\n' +
        chalk.cyan('=> Di '),
        chalk.white(m.isGroup ? pushname : 'Private Chat'),
        chalk.cyan(dengan_nolv)
    );
}


const getDepoData = () => {
    try {
        const ref = cek("deposit", m.sender);
        if (!ref) return {};

        const filePath = `./SETTING/DB/TRANSACTION/Api/Deposit/${ref}.json`;

        if (!fs.existsSync(filePath)) return {};

        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
        console.error('[GET DEPOSIT DATA]', error);
        return {};
    }
};

const checkUserData = (userId, property) => {
    const deppo = getDepoData();
    const userData = Object.values(deppo).find(data => data && data.id === userId);

    return userData ? userData[property] : null;
};

const checkIdDepo = (userId) => {
    return !!checkUserData(userId, 'id');
};

const checkRefDepo = (userId) => {
    return checkUserData(userId, 'ref');
};

const checkStsDepo = (userId) => {
    return checkUserData(userId, 'status');
};

const checkIdBuy = (userId) => {
    return !!checkUserData(userId, 'id');
};

const checkRefBuy = (userId) => {
    return checkUserData(userId, 'ref');
};

if (command) {
    // Tempat proses command jika diperlukan
}

function formatmoney(amount, options = {}) {
    const {
        currency = "IDR",
        locale = "id-ID",
        minimumFractionDigits = 0,
        maximumFractionDigits = 0,
        useSymbol = true
    } = options;

    const nominal = Number(amount) || 0;

    const formattedAmount = nominal.toLocaleString(locale, {
        style: "currency",
        currency,
        minimumFractionDigits,
        maximumFractionDigits,
    });

    return useSymbol
        ? formattedAmount
        : formattedAmount.replace(/[^\d.,]/g, '');
}

const sendContact = (jid, numbers, name, quoted, mn) => {
    const number = String(numbers).replace(/[^0-9]/g, '');

    const vcard = 'BEGIN:VCARD\n'
        + 'VERSION:3.0\n'
        + 'FN:' + name + '\n'
        + 'ORG:;\n'
        + 'TEL;type=CELL;type=VOICE;waid=' + number + ':+' + number + '\n'
        + 'END:VCARD';

    return AnanthaGanz.sendMessage(
        jid,
        {
            contacts: {
                displayName: name,
                contacts: [{ vcard }]
            },
            mentions: mn || []
        },
        { quoted: quoted }
    );
};

function generateRandomString(length) {
    const chars = '1234567890';
    let result = '';
    const randomBytes = crypto.randomBytes(length);

    for (let i = 0; i < length; i++) {
        const byte = randomBytes[i] % chars.length;
        result += chars.charAt(byte);
    }

    return result.toLowerCase();
}

function generateRandomDateCode() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const date = String(now.getDate()).padStart(2, '0');
    const randomCode = generateRandomString(4);

    return `${date}${month}${randomCode}`;
}

function generateRandomString1(length) {
    const chars = '11223344556677889911100';
    let result = '';
    const randomBytes = crypto.randomBytes(length);

    for (let i = 0; i < length; i++) {
        const byte = randomBytes[i] % chars.length;
        result += chars.charAt(byte);
    }

    return result.toLowerCase();
}

const mentions = (teks, memberr, id) => {
    const options = {
        sendEphemeral: true,
        contextInfo: {
            mentions: memberr || []
        }
    };

    if (id) {
        options.quoted = m;
    }

    return AnanthaGanz.sendMessage(
        from,
        {
            text: String(teks).trim(),
            jpegThumbnail: global.AnanthaGanzmenu
        },
        options
    );
};

const randomPay = generateRandomString(4);
const pascarandom = generateRandomString(4);
const angkaString = generateRandomString1(3);
const erg = generateRandomString(2);

function boolToString(value) {
    return value ? 'iyah' : 'tidak';
}

const formatp = sizeFormatter({
    std: 'JEDEC',
    decimalPlaces: 2,
    keepTrailingZeroes: false,
    render: (literal, symbol) => `${literal} ${symbol}B`,
});

const isUrl = (url) => {
    if (!url || typeof url !== 'string') return null;

    return url.match(
        /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)/gi
    );
};

const jsonformat = (string) => {
    return JSON.stringify(string, null, 2);
};

// Berfungsi Untuk Hit API & Mengirim Data Headers

const { createCanvas, loadImage } = require('canvas');
const path = require('path');

async function generateInvoiceImage(data) {
    const templatePath = './template/invoice.png';
    const outputDir = './invoice/';

    if (!fs.existsSync(templatePath)) {
        throw new Error('Template ./template/invoice.png tidak ditemukan.');
    }

    const template = await loadImage(templatePath);

    const canvas = createCanvas(template.width, template.height);
    const ctx = canvas.getContext('2d');

    ctx.drawImage(template, 0, 0, template.width, template.height);

    // Sesuaikan koordinat dengan desain template invoice.png kamu.
    ctx.fillStyle = '#111827';
    ctx.textBaseline = 'middle';

    function tulis(teks, x, y, ukuran = 24, tebal = false) {
        ctx.font = `${tebal ? 'bold' : 'normal'} ${ukuran}px Arial`;
        ctx.fillText(String(teks ?? '-'), x, y);
    }

    // DATA INVOICE
    tulis(data.inv, 280, 180, 25, true);
    tulis(data.ket, 280, 240);
    tulis(data.get, 280, 300);
    tulis(data.pay, 280, 360, 25, true);
    tulis(data.time, 280, 420);
    tulis(data.sn, 280, 480);
    tulis(data.saldoAwal, 280, 540);
    tulis(data.saldoAkhir, 280, 600);

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(
        outputDir,
        `inv-${String(data.inv).replace(/[^a-zA-Z0-9_-]/g, '')}.png`
    );

    fs.writeFileSync(outputPath, canvas.toBuffer('image/png'));

    try {
        await AnanthaGanz.sendMessage(m.chat, {
            image: fs.readFileSync(outputPath),
            caption: data.caption || `✅ Invoice transaksi *${data.inv}*`,
            mentions: data.sender ? [data.sender] : []
        });
    } finally {
        if (fs.existsSync(outputPath)) {
            fs.unlinkSync(outputPath);
        }
    }
}



let ananthaa = `${idshopkuStore.getAdminNumber()}@s.whatsapp.net`;

const FILE_PELANGGAN = './SETTING/DB/dataPelanggan.json';
const FILE_PREPAID = './SETTING/DB/dataPrepaid.json';

// BACA DATABASE MEMBER
const bacaUserTerbaru = () => {
    const data = JSON.parse(
        fs.readFileSync(FILE_PELANGGAN, 'utf8')
    );

    if (!Array.isArray(data)) {
        throw new Error('dataPelanggan.json bukan array yang valid.');
    }

    return data;
};

// SIMPAN DATABASE SECARA ATOMIK
const tulisUserAman = (data) => {
    const tempFile = `${FILE_PELANGGAN}.${process.pid}.tmp`;

    try {
        fs.writeFileSync(
            tempFile,
            JSON.stringify(data, null, 2),
            'utf8'
        );

        fs.renameSync(tempFile, FILE_PELANGGAN);
    } catch (error) {
        if (fs.existsSync(tempFile)) {
            fs.unlinkSync(tempFile);
        }

        throw error;
    }
};

// DATA PREPAID
let r = JSON.parse(
    fs.readFileSync(FILE_PREPAID, 'utf8')
);

// CACHE MEMBER
let aa = bacaUserTerbaru();
let user = bacaUserTerbaru();

const perbaruiCacheUser = (data) => {
    user = JSON.parse(JSON.stringify(data));
    aa = JSON.parse(JSON.stringify(data));
};

// TAMBAH MEMBER BARU
const tambahUser = (dataBaru) => {
    const terbaru = bacaUserTerbaru();

    if (terbaru.some(item => item.id === dataBaru.id)) {
        perbaruiCacheUser(terbaru);
        return false;
    }

    terbaru.push(dataBaru);

    tulisUserAman(terbaru);
    perbaruiCacheUser(terbaru);

    return true;
};

// UBAH MEMBER DENGAN DATA TERBARU
const ubahUser = (id, callback) => {
    const terbaru = bacaUserTerbaru();

    const index = terbaru.findIndex(
        item => item.id === id
    );

    if (index === -1) {
        perbaruiCacheUser(terbaru);
        return null;
    }

    const hasil = callback(terbaru[index], terbaru);

    tulisUserAman(terbaru);
    perbaruiCacheUser(terbaru);

    return hasil === undefined
        ? JSON.parse(JSON.stringify(terbaru[index]))
        : hasil;
};

// CEK REGISTRASI
const daftar = () => {
    return m.reply('You are not registered yet');
};

// CEK DATA MEMBER TERBARU
const cek = (satu, dua) => {
    const data = bacaUserTerbaru();

    const pelanggan = data.find(
        item => item.id === dua
    );

    return pelanggan ? pelanggan[satu] : null;
};

// UPDATE SALDO, POIN, DAN FIELD MEMBER
const sett = (satu, dua, tiga) => {
    const fieldSaldo = ['+saldo', '-saldo', '+poin', '-poin'];

    if (fieldSaldo.includes(satu)) {
        const jumlah = Number(tiga);

        if (!Number.isSafeInteger(jumlah) || jumlah < 0) {
            throw new Error(`Nominal ${satu} tidak valid.`);
        }

        return ubahUser(dua, data => {
            const field = satu.includes('saldo') ? 'saldo' : 'poin';
            const saldoSekarang = Number(data[field] ?? 0);

            if (!Number.isSafeInteger(saldoSekarang) || saldoSekarang < 0) {
                throw new Error(`${field} member tidak valid.`);
            }

            if (satu.startsWith('-') && saldoSekarang < jumlah) {
                throw new Error(
                    field === 'saldo'
                        ? 'Saldo tidak mencukupi.'
                        : 'Poin tidak mencukupi.'
                );
            }

            const hasil = satu.startsWith('+')
                ? saldoSekarang + jumlah
                : saldoSekarang - jumlah;

            if (!Number.isSafeInteger(hasil) || hasil < 0) {
                throw new Error(`Hasil perubahan ${field} tidak valid.`);
            }

            data[field] = hasil;

            return hasil;
        });
    }

    const fieldDiizinkan = [
        'price',
        'tanggal_trx',
        'tanggal_deposit',
        'status',
        'product_name',
        'reff',
        'deposit',
        'reff_deposit',
        'buyer_sku_code',
        'tujuan',
        'desc',
        'level',
        'desc_prabayar',
        'layanan',
        'allapi',
        'digiflazz',
        'paydisini',
        'digiuser',
        'digiapi',
        'pdsini',
        'merchant_id',
        'secret_key',
        'APInick',
        'smm_harga',
        'smm_name',
        'smm_status',
        'smm_no',
        'smm_code',
        'smm_quantity',
        'provider',
        'type',
        'profitsmm',
        'poin_pending',
        'botstore_admin',
        'api_idsmm',
        'api_keysmm',
        'medanpedia',
        'saldosmm'
    ];

    if (!fieldDiizinkan.includes(satu)) {
        throw new Error(`Field member tidak diizinkan: ${satu}`);
    }

    return ubahUser(dua, data => {
        data[satu] = tiga;
        return tiga;
    });
};




// ==================================================
// CEK REGISTRASI PELANGGAN
// ==================================================

if (cek('id', m.sender) == null) {
    const isChief = m.sender === ananthaa;

    const dataPelangganBaru = isChief
        ? {
            id: m.sender,
            product_name: '',
            tujuan: '',
            price: 0,
            saldo: 0,
            reff: '',
            buyer_sku_code: '',
            status: true,
            desc: '',
            deposit: '',
            reff_deposit: true,
            tanggal_deposit: '',
            level: 'Chief',
            layanan: '',
            allapi: true,
            digiflazz: true,
            paydisini: true,
            digiuser: '',
            digiapi: '',
            pdsini: '',
            merchant_id: '',
            secret_key: '',
            api_idsmm: '',
            api_keysmm: '',
            medanpedia: true,
            APInick: '',
            smm_harga: '',
            smm_status: '',
            smm_no: '',
            smm_code: '',
            smm_quantity: '',
            poin: 0,
            poin_pending: 0
        }
        : {
            id: m.sender,
            product_name: '',
            tujuan: '',
            price: 0,
            saldo: 0,
            saldosmm: 0,
            reff: '',
            buyer_sku_code: '',
            status: true,
            desc: '',
            deposit: '',
            reff_deposit: true,
            tanggal_deposit: '',
            desc_prabayar: '',
            level: 'Jagoan Z',
            layanan: '',
            smm_harga: '',
            smm_status: '',
            smm_no: '',
            smm_code: '',
            smm_quantity: '',
            poin: 0,
            poin_pending: 0
        };

    tambahUser(dataPelangganBaru);
}


// ==================================================
// KREDIT DEPOSIT SEKALI SAJA
// ==================================================

const kreditDepositSekali = (id, ref, jumlah) => {
    if (!ref || !Number.isSafeInteger(jumlah) || jumlah <= 0) {
        return { ok: false, alasan: 'invalid' };
    }

    return ubahUser(id, (data) => {
        if (!data._deposit_credits || typeof data._deposit_credits !== 'object') {
            data._deposit_credits = {};
        }

        // Referensi ini pernah dikreditkan: jangan ulangi.
        if (data._deposit_credits[ref]) {
            return {
                ok: false,
                alasan: 'sudah_diproses',
                saldo: Number(data.saldo) || 0
            };
        }

        const saldoAwal = Number(data.saldo) || 0;

        if (!Number.isSafeInteger(saldoAwal) || saldoAwal < 0) {
            return { ok: false, alasan: 'saldo_tidak_valid' };
        }

        const saldoAkhir = saldoAwal + jumlah;

        if (!Number.isSafeInteger(saldoAkhir)) {
            return { ok: false, alasan: 'batas_saldo' };
        }

        data.saldo = saldoAkhir;

        // Disimpan bersamaan dengan saldo dalam satu penulisan JSON.
        data._deposit_credits[ref] = {
            jumlah,
            saldo_awal: saldoAwal,
            saldo_akhir: saldoAkhir,
            waktu: new Date().toISOString()
        };

        return {
            ok: true,
            saldoAwal,
            saldoAkhir
        };
    });
};


// ==================================================
// DEBIT / REFUND TRANSAKSI SEKALI SAJA
// ==================================================

const debitSaldoTransaksi = (id, ref, jumlah) => {
    if (!ref || !Number.isSafeInteger(jumlah) || jumlah <= 0) {
        return { ok: false, alasan: 'invalid' };
    }

    return ubahUser(id, (data) => {
        if (!data._botstore_balance_ops || typeof data._botstore_balance_ops !== 'object') {
            data._botstore_balance_ops = {};
        }

        const lama = data._botstore_balance_ops[ref];

        if (lama) {
            return {
                ok: false,
                alasan: 'sudah_diproses',
                transaksi: lama
            };
        }

        const saldoAwal = Number(data.saldo) || 0;

        if (!Number.isSafeInteger(saldoAwal) || saldoAwal < 0) {
            return { ok: false, alasan: 'saldo_tidak_valid' };
        }

        if (saldoAwal < jumlah) {
            return {
                ok: false,
                alasan: 'saldo_kurang',
                saldo: saldoAwal
            };
        }

        const saldoAkhir = saldoAwal - jumlah;

        data.saldo = saldoAkhir;

        data._botstore_balance_ops[ref] = {
            jumlah,
            status: 'debited',
            saldo_awal: saldoAwal,
            saldo_akhir: saldoAkhir,
            waktu: new Date().toISOString()
        };

        return {
            ok: true,
            saldoAwal,
            saldoAkhir
        };
    });
};

const refundSaldoTransaksi = (id, ref) => {
    return ubahUser(id, (data) => {
        const operasi = data._botstore_balance_ops?.[ref];

        if (!operasi) {
            return { ok: false, alasan: 'transaksi_tidak_ditemukan' };
        }

        if (operasi.status === 'refunded') {
            return { ok: false, alasan: 'sudah_refund' };
        }

        if (operasi.status !== 'debited') {
            return { ok: false, alasan: 'status_tidak_bisa_refund' };
        }

        const saldoAwal = Number(data.saldo) || 0;
        const jumlah = Number(operasi.jumlah);

        if (!Number.isSafeInteger(saldoAwal) ||
            !Number.isSafeInteger(jumlah) ||
            jumlah <= 0) {
            return { ok: false, alasan: 'saldo_tidak_valid' };
        }

        const saldoAkhir = saldoAwal + jumlah;

        if (!Number.isSafeInteger(saldoAkhir)) {
            return { ok: false, alasan: 'batas_saldo' };
        }

        data.saldo = saldoAkhir;
        operasi.status = 'refunded';
        operasi.refund_waktu = new Date().toISOString();
        operasi.refund_saldo_awal = saldoAwal;
        operasi.refund_saldo_akhir = saldoAkhir;

        return {
            ok: true,
            saldoAwal,
            saldoAkhir,
            jumlah
        };
    });
};

const selesaikanSaldoTransaksi = (id, ref) => {
    return ubahUser(id, (data) => {
        const operasi = data._botstore_balance_ops?.[ref];

        if (!operasi) {
            return { ok: false, alasan: 'transaksi_tidak_ditemukan' };
        }

        if (operasi.status === 'completed') {
            return { ok: true, sudahSelesai: true };
        }

        if (operasi.status !== 'debited') {
            return { ok: false, alasan: 'status_tidak_valid' };
        }

        operasi.status = 'completed';
        operasi.selesai_waktu = new Date().toISOString();

        return { ok: true };
    });
};

// ==================================================
// READ MESSAGE
// ==================================================

if (command) {
    AnanthaGanz.readMessages([m.key]);
}

let id = cek('id', m.sender);

const dengan_nol = id.replace('@s.whatsapp.net', '').replace('62', '0');
const waktuzone = global.TIMEZONE || 'Asia/Jakarta';
const hariBahasa = [
    'Minggu',
    'Senin',
    'Selasa',
    'Rabu',
    'Kamis',
    'Jumat',
    'Sabtu'
];
const bulanBahasa = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember'
];

const sekarang = moment().tz(waktuzone);

const harijani = hariBahasa[sekarang.day()];
const tanggaljani = sekarang.format('D');
const bulanjani = bulanBahasa[sekarang.month()];
const tahunjani = sekarang.format('YYYY');


const hasiltgl = `${harijani}, ${tanggaljani} ${bulanjani} ${tahunjani}`;

global.AnanthaCEK = idshopkuStore.getIdshopkuApiKey();
global.PayDisiniKey = cek("pdsini", ananthaa);
global.TokoPay_merchant = cek("merchant_id", ananthaa);
global.TokoPay_secret = cek("secret_key", ananthaa);
global.api_IdSmm = cek("api_idsmm", ananthaa);
global.api_KeySmm = cek("api_keysmm", ananthaa);

function getSmmAuto() {
    let profit = cek("profitsmm", ananthaa);
    let axios = require("axios");
    let fs = require("fs");

    let apiKeyA = global.AnanthaCEK;

    var config = {
        method: "POST",
        url: "https://api.idshopku.com/api/config.php",
        data: new URLSearchParams(Object.entries({
            api_key: apiKeyA,
            action: "services",
        })),
    };

    axios(config)
        .then(function (response) {
            if (response.data.data.status == true) {
                let resData = response.data.data;

                resData.forEach(service => {
                    service.price *= profit;
                    service.price = Math.round(service.price);
                });

                let dataNew = JSON.stringify(resData, null, 2);
                fs.writeFileSync('./SETTING/DB/zannstoresmm.json', dataNew);

                console.log("Sip, Data SMM Berhasil Didapatkan");
            } else if (response.data.status == false) {
                console.log(response.data.data);
            }
        })
        .catch(function (error) {
            console.log(error);
        });
}

async function balanceZn() {
    const axios = require("axios");

    try {
        const response = await axios.post(
            "https://api.idshopku.com/api/config.php",
            new URLSearchParams({
                api_key: global.AnanthaCEK,
                action: "profile"
            })
        );

        return response.data.data.balance;
    } catch (error) {
        console.error("Error fetching IDSHOPKU balance:", error.message);
        return null;
    }
}

function cancelPay() {
    setTimeout(() => {
        const deposit = cek("deposit", m.sender);
        const filePath = `./SETTING/DB/TRANSACTION/Api/Deposit/${deposit}.json`;

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        sett("deposit", m.sender, "");
    }, 100);
}

// Zona waktu
const zonaWaktu = typeof waktuzone === 'string' && waktuzone.startsWith('Asia/')
    ? waktuzone
    : `Asia/${waktuzone || 'Jakarta'}`;

// Ucapan waktu
const time = moment().tz(zonaWaktu).format('HH:mm:ss');
let ucapanWaktu1;

if (time < "03:00:00" || time >= "23:59:00") {
    ucapanWaktu1 = 'Malam';
} else if (time < "10:00:00") {
    ucapanWaktu1 = 'Pagi';
} else if (time < "15:00:00") {
    ucapanWaktu1 = 'Siang';
} else if (time < "18:00:00") {
    ucapanWaktu1 = 'Sore';
} else {
    ucapanWaktu1 = 'Malam';
}

// Database Admin Prepaid
const d = JSON.parse(fs.readFileSync('./SETTING/DB/AdminPrepaid.json'));

// Fungsi menyimpan file
function simpan(path, buff) {
    fs.writeFileSync(path, buff);
    return path;
}

// Membulatkan angka ke bawah
const nebal = (angka) => {
    return Math.floor(angka);
};

// Format angka menjadi Rupiah
function toRupiah(angka) {
    var angkaStr = angka.toString();
    var angkaTanpaKoma = angkaStr.split('.')[0];
    var angkaRev = angkaTanpaKoma.split('').reverse().join('');
    var rupiah = '';

    for (var i = 0; i < angkaRev.length; i++) {
        if (i % 3 === 0) {
            rupiah += angkaRev.substr(i, 3) + '.';
        }
    }

    return rupiah.split('', rupiah.length - 1).reverse().join('');
}

// Membuat kode acak
function pickrandoms(length) {
    const symbols = `ABCDEFGHIJKLMNOPQRSTUVWXYZ260409${dengan_nol}`;
    const symbolLength = symbols.length;
    let randomString = '';

    for (let i = 0; i < length; i++) {
        randomString += symbols.charAt(
            Math.floor(Math.random() * symbolLength)
        );
    }

    return randomString;
}

// Tanggal berdasarkan zona waktu
const currentDate = moment().tz(zonaWaktu);
const tanggaly = currentDate.format('DD');
const bulany = currentDate.format('MM');
const tahuny = currentDate.format('YY');

// Kode berita transfer
const beritatf = 'BISAGANTI' + pickrandoms(4);
const kode_random = pickrandoms(4);
const koderefe = `ZPAY${bulany}${tanggaly}${tahuny}${kode_random}26`;

// Blokir nomor tertentu
if (m.sender.startsWith('212')) {
    return AnanthaGanz.updateBlockStatus(m.sender, 'block');
}

// Membaca status WhatsApp
if (m.key.remoteJid == 'status@broadcast') {
    return AnanthaGanz.sendReadReceipt(from, m.sender, [m.key.id]);
}

// Membuat kode transaksi
function pickrandom() {
    const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let randomSymbol = '';

    for (let i = 0; i < 2; i++) {
        randomSymbol += symbols.charAt(
            Math.floor(Math.random() * symbols.length)
        );
    }

    const symbols1 = `${dengan_nol}`;
    let randomSymbol1 = '';

    for (let i = 0; i < 4; i++) {
        randomSymbol1 += symbols1.charAt(
            Math.floor(Math.random() * symbols1.length)
        );
    }

    randomSymbol1 += '26';

    const tanggal = moment().tz(zonaWaktu);
    const year = tanggal.format('YY');
    const month = tanggal.format('MM');
    const day = tanggal.format('DD');

    return `TRX${day}${month}${year}${randomSymbol}${randomSymbol1}`;
}

// Membuat angka referensi 6 digit
function angkaRandom() {
    const symbols = '1234567890';
    let result = '';

    for (let i = 0; i < 6; i++) {
        const randomIndex = Math.floor(Math.random() * symbols.length);
        result += symbols[randomIndex];
    }

    return result;
}

// Memperbarui angka referensi setiap 5 detik
let angkaRef = angkaRandom();

setInterval(() => {
    angkaRef = angkaRandom();
}, 5000);

// Memperbarui kode referensi setiap 5 detik
let koderef = pickrandom();

console.log('Kode referensi pertama:', koderef);

setInterval(() => {
    koderef = pickrandom();
}, 5000);

function TelegraPh(Path) {
    // Seluruh isi fungsi TelegraPh
}
        switch (command) {
     
case 'me':
case 'info': {
    const trxFilePath = './SETTING/DB/dataTrx.json';
    const depFilePath = './SETTING/DB/TRANSACTION/dataDeposit.json';
    const moment = require('moment-timezone');

    const zonaWaktu = waktuzone.startsWith('Asia/')
        ? waktuzone
        : `Asia/${waktuzone}`;

    const waktuNow = moment().tz(zonaWaktu);
    const hariIni = waktuNow.format('YYYY-MM-DD');
    const hasiltgl = waktuNow.format('dddd, DD MMMM YYYY');

    const sender = m.sender;
    const namaPengguna = pushname || 'Pengguna';

    try {
        // ==============================
        // RIWAYAT TRANSAKSI
        // ==============================
        const trxFileData = JSON.parse(
            fs.readFileSync(trxFilePath, 'utf8')
        );

        const allTrxUserData = Array.isArray(trxFileData)
            ? trxFileData
            : [];

        const trxUserData = allTrxUserData.filter(
            data => data.buyer === sender
        );

        const totalTransactions = trxUserData.length;

        const trxHariIni = trxUserData.filter(data => {
            if (data.date) {
                return String(data.date).startsWith(hariIni);
            }

            if (data.waktu) {
                return data.waktu === waktuNow.format('DD/MM/YY');
            }

            return false;
        }).length;

        // ==============================
        // RIWAYAT DEPOSIT
        // ==============================
        const depFileData = JSON.parse(
            fs.readFileSync(depFilePath, 'utf8')
        );

        const allDepUserData = Array.isArray(depFileData)
            ? depFileData
            : [];

        const depUserData = allDepUserData.filter(
            data => data.buyer === sender
        );

        const totalDeposits = depUserData.length;

        // ==============================
        // INFORMASI PENGGUNA
        // ==============================
        const namaToko = idshopkuStore.getStoreName() || 'IDSHOPKU';

        const levelPengguna = cek('level', sender);
        const saldoPengguna = formatmoney(cek('saldo', sender));
        const uidPengguna = sender.replace('@s.whatsapp.net', '');

        // ==============================
        // TEMPLATE DEFAULT
        // ==============================
        const defaultInfoTemplate = `╭━━━〔 \${namaToko.toUpperCase()} 〕━━━╮
┃       ✦ ACCOUNT CENTER ✦
┣━━━━━━━━━━━━━━━━━━
┃ INFORMASI PENGGUNA
┃ Nama      : \${pushname}
┃ UID       : \${sender.replace("@s.whatsapp.net", "")}
┃ Level     : \${cek("level", m.sender)}
┣━━━━━━━━━━━━━━━━━━
┃ INFORMASI SALDO
┃ Saldo     : \${formatmoney(cek("saldo", m.sender))}
┣━━━━━━━━━━━━━━━━━━
┃ RIWAYAT TRANSAKSI
┃ Total     : \${totalTransactions} transaksi
┃ Hari ini  : \${trxHariIni} transaksi
┃ Deposit   : \${totalDeposits}
┣━━━━━━━━━━━━━━━━━━
┃ AKSES PRODUK
┃ .list   - Produk manual
┃ .produk - Produk otomatis
┣━━━━━━━━━━━━━━━━━━
┃ Waktu   : \${waktuNow.format('HH:mm:ss')}
┃ Hari    : \${hasiltgl}
╰━━━━━━━━━━━━━━━━━━╯
       Terima kasih telah menggunakan
          \${namaToko.toUpperCase()}`;

        // ==============================
        // TEMPLATE WEBSITE BOTSTORE
        // ==============================
        const websiteTemplate = idshopkuStore.getInfoTemplate();

        let infoMessage = (
            typeof websiteTemplate === 'string' &&
            websiteTemplate.trim()
        )
            ? websiteTemplate
            : defaultInfoTemplate;

        // ==============================
        // PLACEHOLDER
        // ==============================
        const placeholders = {
            '${namaToko.toUpperCase()}': namaToko.toUpperCase(),
            '${pushname}': namaPengguna,

            '${sender.replace("@s.whatsapp.net", "")}':
                uidPengguna,

            '${cek("level", m.sender)}':
                levelPengguna,

            '${formatmoney(cek("saldo", m.sender))}':
                saldoPengguna,

            '${totalTransactions}':
                totalTransactions,

            '${trxHariIni}':
                trxHariIni,

            '${totalDeposits}':
                totalDeposits,

            "${waktuNow.format('HH:mm:ss')}":
                waktuNow.format('HH:mm:ss'),

            '${hasiltgl}':
                hasiltgl
        };

        // ==============================
        // PROSES TEMPLATE
        // ==============================
        for (const [placeholder, value] of Object.entries(placeholders)) {
            infoMessage = infoMessage
                .split(placeholder)
                .join(String(value ?? ''));
        }

        // ==============================
        // KIRIM PESAN
        // ==============================
        reply(infoMessage.trim());

    } catch (error) {
        console.error('Error case info:', error);
        reply('Gagal mengambil data akun. Coba lagi nanti.');
    }

    break;
}           

case 'produk': {
    try {
        const apiKey = idshopkuStore.getIdshopkuApiKey();

        if (!apiKey) {
            return reply(
                'API Key IDSHOPKU belum diatur di BotStore.'
            );
        }

        // Ambil katalog produk langsung dari API IDSHOPKU.
        const response = await axios.post(
            'https://idshopku.com/api/get-product',
            {},
            {
                headers: {
                    api_key: apiKey,
                    Accept: 'application/json'
                },
                timeout: 30000
            }
        );

        const result = response.data;

        if (!result || result.success !== true) {
            return reply(
                `Gagal mengambil produk IDSHOPKU.\n${
                    result?.message || 'Respons API tidak valid.'
                }`
            );
        }

        const products = Array.isArray(result.data)
            ? result.data
            : [];

        if (!products.length) {
            return reply(
                'Belum ada produk IDSHOPKU yang tersedia.'
            );
        }

        // Urutkan produk dari A sampai Z.
        products.sort((a, b) =>
            String(a.title || '').localeCompare(
                String(b.title || ''),
                'id',
                { sensitivity: 'base' }
            )
        );

        // Susun daftar produk.
        const daftarProduk = products.map((product, index) => {
            const name = product.title || 'Produk tanpa nama';

            const code = String(
                product.code || '-'
            ).trim().toLowerCase();

            return (
                `${index + 1}. ${name}\n` +
                `   - Ketik *${code}*`
            );
        }).join('\n\n');

        // Susun pesan daftar produk.
        const message =
            `╭━━━〔 DAFTAR PRODUK IDSHOPKU 〕━━━╮\n` +
            `┃ Total Produk: ${products.length}\n` +
            `┃ Urutan: A - Z\n` +
            `┣━━━━━━━━━━━━━━━━━━━━\n\n` +
            `${daftarProduk}\n\n` +
            `╰━━━━━━━━━━━━━━━━━━━━╯`;

        // Pecah pesan maksimal 3000 karakter.
        const maxLength = 3000;
        const messages = [];
        let currentMessage = '';

        for (const line of message.split('\n')) {
            const nextMessage = currentMessage
                ? currentMessage + '\n' + line
                : line;

            if (
                nextMessage.length > maxLength &&
                currentMessage
            ) {
                messages.push(currentMessage);
                currentMessage = line;
            } else {
                currentMessage = nextMessage;
            }
        }

        if (currentMessage) {
            messages.push(currentMessage);
        }

        // Kirim daftar produk.
        for (const text of messages) {
            await reply(text);
        }

    } catch (error) {
        console.error(
            '[PRODUCT LIST] Gagal mengambil produk:',
            error.response?.data || error.message
        );

        await reply(
            error.response?.data?.message ||
            'Gagal mengambil daftar produk IDSHOPKU.'
        );
    }

    break;
}

            


case 'ipv4':
case 'getip': {
    if (m.isGroup) {
        return m.reply(mess.private);
    }

    if (!idshopkuStore.isAdminNumber(sender)) {
        return m.reply(mess.owner);
    }

    try {
        const headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        };

        const response = await fetch('https://api.myip.com', {
            method: 'GET',
            headers,
            redirect: 'follow'
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const res = await response.json();

        const ipv4Regex = /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;

        if (res.ip && ipv4Regex.test(res.ip)) {
            return m.reply(res.ip);
        }

        return m.reply('Gagal mengambil informasi IP IPv4. Silakan coba lagi nanti.');

    } catch (error) {
        console.error('Error fetching IP:', error);
        return m.reply('Gagal mengambil informasi IP. Silakan coba lagi nanti.');
    }
}
break;

case 'manfaat': {
                reply(
                    `*Keuntungan Upgrade ke Collector Z:*\n\n` +
                    `1. Akses penuh ke semua fitur premium seperti Ceknickname, topuser, dan lainnya.\n` +
                    `2. Potongan harga 10% setiap pembelian minimal Rp. 5.000 hingga maksimal pembelian Rp. 2.000.000\n` +
                    `3. Nikmati fitur transfer antar pengguna untuk kemudahan transaksi.\n` +
                    `4. Dapatkan langsung saldo Rp. 5.000 saat upgrade ke Collector Z\n` +
                    `5. Keuntungan Poin Meningkat 3%\n\n` +
                    `Jangan lewatkan kesempatan ini! Upgrade sekarang hanya dengan Rp. 25.000.`
                );
            }
                break;
        



case 'delprem': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply(mess.owner);
    }

    const siapa = args[0];

    if (!siapa) {
        return reply(`Format yang benar:\n${prefix}delprem 628xxxx`);
    }

    const target = siapa.replace(/[^0-9]/g, '').replace(/^0/, '62');

    if (!/^62[0-9]{8,14}$/.test(target)) {
        return reply('Nomor telepon tidak valid.');
    }

    const jid = target + '@s.whatsapp.net';

    const hasil = ubahUser(jid, data => {
        if (data.level !== 'Collector Z') {
            return { ok: false, alasan: 'bukan_premium' };
        }

        data.level = 'Jagoan Z';

        return { ok: true };
    });

    if (!hasil) {
        return reply('Nomor tidak terdaftar di database.');
    }

    if (!hasil.ok) {
        return reply('User tersebut tidak memiliki level Collector Z.');
    }

    await reply(
        `✅ BERHASIL MENGHAPUS PREMIUM\n\n` +
        `Nomor: ${target}\n` +
        `Level sebelumnya: Collector Z\n` +
        `Level sekarang: Jagoan Z`
    );

    try {
        await AnanthaGanz.sendMessage(jid, {
            text:
                `Informasi akun IDSHOPKU:\n` +
                `Level premium Collector Z kamu telah dinonaktifkan oleh admin.\n` +
                `Level sekarang: Jagoan Z.`
        });
    } catch (error) {
        console.error('Gagal mengirim notifikasi delprem:', error);
    }
}
break;
case 'addprem': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply(mess.owner);
    }

    const siapa = args[0];

    if (!siapa) {
        return reply(`Format yang benar:\n${prefix}addprem 628xxxx`);
    }

    const target = siapa.replace(/[^0-9]/g, '').replace(/^0/, '62');

    if (!/^62[0-9]{8,14}$/.test(target)) {
        return reply('Nomor telepon tidak valid.');
    }

    const jid = target + '@s.whatsapp.net';

    const hasil = ubahUser(jid, data => {
        if (data.level === 'Collector Z') {
            return { ok: false, alasan: 'sudah_premium' };
        }

        data.level = 'Collector Z';

        return { ok: true };
    });

    if (!hasil) {
        return reply('Nomor tidak terdaftar di database.');
    }

    if (!hasil.ok) {
        return reply('Oops, User tersebut telah menjadi Collector Z.');
    }

    await reply(
        `✅ BERHASIL MENAMBAHKAN PREMIUM\n\n` +
        `Nomor: ${target}\n` +
        `Level: Collector Z`
    );

    try {
        await AnanthaGanz.sendMessage(jid, {
            text:
                `🎉 Selamat! Akun kamu telah mendapatkan level Collector Z.\n` +
                `Terima kasih telah menggunakan IDSHOPKU.`
        });
    } catch (error) {
        console.error('Gagal mengirim notifikasi addprem:', error);
    }
}
break;


case 'jadiadmin': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply(mess.owner);
    }

    const siapa = args[0];

    if (!siapa) {
        return reply(`Format: ${prefix}jadiadmin 628xxxx`);
    }

    const nomor = siapa.replace(/[^0-9]/g, '').replace(/^0/, '62');
    if (!/^62[0-9]{8,14}$/.test(nomor)) {
        return reply('Format nomor tidak valid.');
    }

    const jid = `${nomor}@s.whatsapp.net`;

    const hasil = ubahUser(jid, (data) => {
        if (data.botstore_admin === true) return 'sudah';
        data.botstore_admin = true;
        return 'berhasil';
    });

    if (hasil === null) {
        return reply('Member tidak ditemukan.');
    }

    if (hasil === 'sudah') {
        return reply('Member tersebut sudah menjadi admin BotStore.');
    }

    return reply(`Berhasil menjadikan ${nomor} sebagai admin BotStore.`);
}
case 'hapusadmin': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply(mess.owner);
    }

    const siapa = args[0];

    if (!siapa) {
        return reply(`Format: ${prefix}hapusadmin 628xxxx`);
    }

    const nomor = siapa.replace(/[^0-9]/g, '').replace(/^0/, '62');
    if (!/^62[0-9]{8,14}$/.test(nomor)) {
        return reply('Format nomor tidak valid.');
    }

    const jid = `${nomor}@s.whatsapp.net`;

    const hasil = ubahUser(jid, (data) => {
        if (data.botstore_admin !== true) return 'bukan';
        data.botstore_admin = false;
        return 'berhasil';
    });

    if (hasil === null) {
        return reply('Member tidak ditemukan.');
    }

    if (hasil === 'bukan') {
        return reply('Member tersebut bukan admin BotStore.');
    }

    return reply(`Berhasil menghapus admin BotStore ${nomor}.`);
}


case 'restart': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply('Khusus Admin BotStore!');
    }

    reply('Bot akan restart dalam 5 detik...');

    setTimeout(() => {
        process.exit();
    }, 5000);
}
break;

case 'cekuser': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply('Fitur ini hanya untuk Admin BotStore.');
    }

    const nomorInput = text.trim().split(/\s+/)[0];

    if (!nomorInput) {
        return reply(`Gunakan format:\n${prefix}cekuser 628xxx`);
    }

    const nomor = nomorInput.replace(/[^0-9]/g, '').replace(/^0/, '62');

    if (!/^62[0-9]{8,14}$/.test(nomor)) {
        return reply('Nomor telepon tidak valid.');
    }

    const targetId = nomor + '@s.whatsapp.net';

    const target = bacaUserTerbaru().find(
        user => user.id === targetId
    );

    if (!target) {
        return reply('Pengguna tidak ditemukan dalam database.');
    }

    const saldo = cek('saldo', targetId);
    const level = cek('level', targetId);
    const uid = nomor;

    let trxCount = 0;
    let depoCount = 0;

    try {
        const trxData = JSON.parse(
            fs.readFileSync('./SETTING/DB/dataTrx.json', 'utf8')
        );

        const depoData = JSON.parse(
            fs.readFileSync('./SETTING/DB/TRANSACTION/dataDeposit.json', 'utf8')
        );

        trxCount = trxData.filter(d => d.buyer === targetId).length;
        depoCount = depoData.filter(d => d.buyer === targetId).length;

    } catch (e) {
        console.error('Gagal membaca riwayat:', e);
    }

    const pesan =
        `INFO USER ${nomor}\n\n` +
        `> UID         : ${uid}\n` +
        `> Saldo       : ${formatmoney(saldo)}\n` +
        `> Level       : ${level}\n` +
        `> Transaksi   : ${trxCount}\n` +
        `> Deposit     : ${depoCount}\n` +
        `> Status DB   : Terdaftar\n\n` +
        `========================`;

    return reply(pesan);
}
break;





case 'mutasisaldo': {
    const fs = require('fs');
    const logPath = './SETTING/DB/TRANSACTION/dataDeposit.json';
    const isBotStoreAdmin = idshopkuStore.isAdminNumber(sender);

    if (!fs.existsSync(logPath)) {
        return reply('Belum ada mutasi saldo yang tercatat.');
    }

    let allLogs = [];

    try {
        allLogs = JSON.parse(fs.readFileSync(logPath, 'utf8'));

        if (!Array.isArray(allLogs)) {
            allLogs = [];
        }

    } catch (e) {
        console.error('Gagal membaca data mutasi saldo:', e);
        return reply('Gagal membaca data mutasi saldo.');
    }

    let target = m.sender;

    // Admin BotStore dapat mengecek mutasi pengguna lain
    if (text && isBotStoreAdmin) {
        const input = text.replace(/[^0-9]/g, '');

        if (!input) {
            return reply('Nomor WhatsApp tidak valid.');
        }

        const nomor = input.replace(/^0/, '62');
        target = nomor + '@s.whatsapp.net';
    }

    const logs = allLogs.filter(d => d.buyer === target);

    if (logs.length === 0) {
        return reply(
            `Tidak ditemukan mutasi saldo untuk ${text && isBotStoreAdmin ? target.split('@')[0] : 'akun kamu'}.`
        );
    }

    const hasil = logs.slice(-10).reverse().map((log, i) => {
        const ref = log.no_pembayaran || '-';
        const waktu = log.waktu || '-';
        const status = log.status || '-';
        const metode = log.method || '-';

        const awal = formatmoney(log.saldo_awal || 0);
        const akhir = formatmoney(log.saldo_akhir || 0);

        const perubahan = log.tambah
            ? `+${formatmoney(log.tambah)}`
            : log.kurangi
                ? `-${formatmoney(log.kurangi)}`
                : log.jumlah
                    ? formatmoney(log.jumlah)
                    : 'Rp0';

        return (
            `> MUTASI #${i + 1}\n` +
            `> Ref        : ${ref}\n` +
            `> Status     : ${status}\n` +
            `> Metode     : ${metode}\n` +
            `> Waktu      : ${waktu}\n` +
            `> Awal       : ${awal}\n` +
            `> Perubahan  : ${perubahan}\n` +
            `> Akhir      : ${akhir}\n` +
            `====================`
        );
    }).join('\n');

    reply(
        `RIWAYAT MUTASI SALDO\n` +
        `User: ${target.replace('@s.whatsapp.net', '')}\n` +
        `====================\n` +
        `${hasil}`
    );
}
break;


case 'addsaldo': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply('Fitur ini hanya untuk Admin BotStore.');
    }

    const fs = require('fs');
    const moment = require('moment-timezone');

    const [siapa, jumlah] = q.trim().split(/\s+/);
    const brp = Number(jumlah);

    if (!siapa || !Number.isSafeInteger(brp)) {
        return reply('Format: .addsaldo 628xxxx 10000');
    }

    const nomor = siapa.replace(/[^0-9]/g, '').replace(/^0/, '62');

    if (!/^62[0-9]{8,14}$/.test(nomor)) {
        return reply('Nomor telepon tidak valid.');
    }

    if (brp < 1 || brp > 100000000) {
        return reply('Jumlah antara 1 - 100 juta.');
    }

    const wanet = nomor + '@s.whatsapp.net';
    const ref = 'ADDSLD-' + Date.now();

    const hasil = ubahUser(wanet, (data) => {
        const saldoAwal = Number(data.saldo) || 0;

        if (!Number.isSafeInteger(saldoAwal) || saldoAwal < 0) {
            return { ok: false, alasan: 'saldo' };
        }

        const saldoAkhir = saldoAwal + brp;

        if (!Number.isSafeInteger(saldoAkhir)) {
            return { ok: false, alasan: 'batas' };
        }

        data.saldo = saldoAkhir;

        return {
            ok: true,
            saldoAwal,
            saldoAkhir
        };
    });

    if (hasil === null) {
        return reply('Nomor tidak terdaftar di database.');
    }

    if (!hasil.ok) {
        return reply('Saldo member tidak valid atau melebihi batas.');
    }

    const logPath = './SETTING/DB/TRANSACTION/dataDeposit.json';
    const now = moment().tz('Asia/Jakarta');

    const logData = {
        buyer: wanet,
        waktu: now.format('YYYY-MM-DD HH:mm:ss'),
        tambah: brp,
        saldo_awal: hasil.saldoAwal,
        saldo_akhir: hasil.saldoAkhir,
        status: 'Manual-Add',
        admin: m.sender,
        no_pembayaran: ref
    };

    try {
        let logs = [];

        if (fs.existsSync(logPath)) {
            logs = JSON.parse(fs.readFileSync(logPath, 'utf8'));
            if (!Array.isArray(logs)) logs = [];
        }

        logs.push(logData);

        const tempLog = `${logPath}.${process.pid}.tmp`;
        fs.writeFileSync(tempLog, JSON.stringify(logs, null, 2), 'utf8');
        fs.renameSync(tempLog, logPath);
    } catch (error) {
        console.error('Gagal simpan log addsaldo:', error);
    }

    await reply(
        `✅ SALDO BERHASIL DITAMBAHKAN\n\n` +
        `Nomor: ${nomor}\n` +
        `Jumlah: ${formatmoney(brp)}\n` +
        `Saldo: ${formatmoney(hasil.saldoAwal)} ➜ ${formatmoney(hasil.saldoAkhir)}\n` +
        `Ref: ${ref}`
    );

    try {
        await AnanthaGanz.sendMessage(wanet, {
            text:
                `Saldo kamu telah ditambahkan sebesar ${formatmoney(brp)}.\n` +
                `Saldo: ${formatmoney(hasil.saldoAwal)} ➜ ${formatmoney(hasil.saldoAkhir)}`
        });
    } catch (error) {
        console.error('Gagal mengirim notifikasi addsaldo:', error);
    }
}
break;
case 'minbalance': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return reply(mess.owner);
    }

    if (!text || !text.includes('|')) {
        return reply(`Format salah!\nContoh: ${prefix}minbalance 62851xxxx|20000`);
    }

    const fs = require('fs');
    const moment = require('moment-timezone');

    const filePath = './SETTING/DB/TRANSACTION/dataDeposit.json';

    const [idInput, jumlahInput] = text.split('|');

    const id = (idInput || '').replace(/[^0-9]/g, '').replace(/^0/, '62');
    const saldoKurang = Number((jumlahInput || '').trim());

    if (!/^62[0-9]{8,14}$/.test(id)) {
        return reply('Nomor WhatsApp tidak valid.');
    }

    if (!Number.isSafeInteger(saldoKurang) || saldoKurang <= 0 || saldoKurang > 100000000) {
        return reply('Jumlah saldo tidak valid. Maksimal 100 juta.');
    }

    const jid = id + '@s.whatsapp.net';
    const ref = `MANUAL-SUB-${Date.now()}`;

    const hasil = ubahUser(jid, (data) => {
        const saldoSebelum = Number(data.saldo) || 0;

        if (!Number.isSafeInteger(saldoSebelum) || saldoSebelum < 0) {
            return { ok: false, alasan: 'saldo' };
        }

        if (saldoKurang > saldoSebelum) {
            return {
                ok: false,
                alasan: 'kurang',
                saldoSebelum
            };
        }

        const saldoSesudah = saldoSebelum - saldoKurang;
        data.saldo = saldoSesudah;

        return {
            ok: true,
            saldoSebelum,
            saldoSesudah
        };
    });

    if (hasil === null) {
        return reply('Nomor tidak terdaftar di database.');
    }

    if (!hasil.ok) {
        if (hasil.alasan === 'kurang') {
            return reply(
                `Saldo tidak mencukupi.\n` +
                `Saldo saat ini: ${formatmoney(hasil.saldoSebelum)}\n` +
                `Jumlah pengurangan: ${formatmoney(saldoKurang)}`
            );
        }

        return reply('Saldo member tidak valid.');
    }

    const logData = {
        buyer: jid,
        no_pembayaran: ref,
        waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss'),
        tambah: 0,
        kurangi: saldoKurang,
        saldo_awal: hasil.saldoSebelum,
        saldo_akhir: hasil.saldoSesudah,
        status: 'Manual-Substract',
        method: 'MANUAL',
        admin: sender
    };

    try {
        let logs = [];

        if (fs.existsSync(filePath)) {
            logs = JSON.parse(fs.readFileSync(filePath, 'utf8'));
            if (!Array.isArray(logs)) logs = [];
        }

        logs.push(logData);

        const tempLog = `${filePath}.${process.pid}.tmp`;
        fs.writeFileSync(tempLog, JSON.stringify(logs, null, 2), 'utf8');
        fs.renameSync(tempLog, filePath);
    } catch (error) {
        console.error('Gagal simpan log pengurangan saldo:', error);
    }

    await reply(
        `✅ PENGURANGAN SALDO BERHASIL\n\n` +
        `Nomor: ${id}\n` +
        `Dikurangi: ${formatmoney(saldoKurang)}\n` +
        `Saldo: ${formatmoney(hasil.saldoSebelum)} ➜ ${formatmoney(hasil.saldoSesudah)}\n` +
        `Ref: ${ref}`
    );

    try {
        await AnanthaGanz.sendMessage(jid, {
            text:
                `Saldo kamu telah dikurangi sebesar ${formatmoney(saldoKurang)} oleh admin.\n` +
                `Saldo awal: ${formatmoney(hasil.saldoSebelum)}\n` +
                `Saldo sekarang: ${formatmoney(hasil.saldoSesudah)}`
        });
    } catch (error) {
        console.error('Gagal mengirim notifikasi pengurangan saldo:', error);
    }
}
break;


case 'manual': {
    const fs = require('fs');
    const senderName = sender.split('@')[0];

    const depositFolder = './SETTING/DB/TRANSACTION/Api/Deposit';

    // Cek invoice aktif
    const depositKey = cek('deposit', m.sender);

    if (depositKey && fs.existsSync(`${depositFolder}/${depositKey}.json`)) {
        return reply(`Kamu masih memiliki invoice aktif.\nKetik *.cancel* untuk membatalkan.`);
    }

    // Validasi nominal
    const amountInput = q.trim().split(/\s+/)[0];
    const depositAmount = amountInput === undefined || amountInput === ''
        ? NaN
        : Number(amountInput);

    if (!Number.isSafeInteger(depositAmount) || depositAmount < 0 || depositAmount > 2000000) {
        return reply('Agar terdaftar di database mohon ketik .Manual 0');
    }

    // Pastikan member terdaftar tanpa menimpa data lama.
    if (cek('id', m.sender) == null) {
        const berhasilTambah = tambahUser({
            id: m.sender,
            saldo: 0,
            level: 'FREE',
            name: pushname || sender
        });

        if (!berhasilTambah && cek('id', m.sender) == null) {
            return reply('Gagal membuat data pelanggan. Silakan coba lagi.');
        }
    }

    const ref = 'DEP-' + Date.now();

    if (!fs.existsSync(depositFolder)) {
        fs.mkdirSync(depositFolder, { recursive: true });
    }

    const depositData = {
        id: m.sender,
        ref,
        method: 'MANUAL',
        diterima: depositAmount,
        total: depositAmount,
        fee: 0,
        url: `https://wa.me/${idshopkuStore.getBotNumber() || global.botNumber}?text=.menu`
    };

    const filePath = `${depositFolder}/${ref}.json`;

    try {
        fs.writeFileSync(filePath, JSON.stringify(depositData, null, 2), 'utf8');
    } catch (e) {
        console.error('Gagal membuat tiket deposit:', e);
        return reply('Gagal membuat tiket deposit. Silakan coba lagi.');
    }

    // Pasang referensi pada data member terbaru.
    const hasilPasang = ubahUser(m.sender, (data) => {
        if (data.deposit) return false;
        data.deposit = ref;
        return true;
    });

    if (hasilPasang !== true) {
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        return reply('Kamu sudah memiliki permintaan deposit aktif. Ketik *.cancel* jika ingin membatalkan.');
    }

    const caption = `*MANUAL DEPOSIT*

Referensi: ${ref}
Jumlah: ${formatmoney(depositAmount)}

Silakan transfer ke Admin & tunggu konfirmasi.`;

    try {
        await AnanthaGanz.sendMessage(from, {
            text: caption
        }, {
            quoted: m
        });

        const notif = `*TIKET DEPOSIT MANUAL BARU*

> Member: ${senderName}
> Ref: ${ref}
> Jumlah: ${formatmoney(depositAmount)}

Ketik *.accdepo ${senderName}* jika transfer sudah diterima.`;

        const adminNumber = idshopkuStore.getAdminNumber();

        if (adminNumber) {
            await AnanthaGanz.sendMessage(`${adminNumber}@s.whatsapp.net`, {
                text: notif
            });
        } else {
            console.error('[BOTSTORE] Nomor Admin belum tersedia.');
        }
    } catch (e) {
        console.error('Gagal mengirim pesan deposit manual:', e);
    }
}
break;
case 'accdepo': {
    if (!idshopkuStore.isAdminNumber(sender)) {
        return m.reply(mess.owner);
    }

    const fs = require('fs');
    const moment = require('moment-timezone');

    const id = (text.split(/\s+/)[0] || '').replace(/[^0-9]/g, '');

    if (!id) {
        return reply('Format salah. Gunakan: .accdepo <nomor_wa>');
    }

    const nomor = id.replace(/^0/, '62');

    if (!/^62[0-9]{8,14}$/.test(nomor)) {
        return reply('Nomor WhatsApp tidak valid.');
    }

    const sndr = `${nomor}@s.whatsapp.net`;
    const depositKey = cek('deposit', sndr);

    if (!depositKey) {
        return reply(`Oops, User ${nomor} tidak melakukan request deposit.`);
    }

    const depositFolder = './SETTING/DB/TRANSACTION/Api/Deposit';
    const filePath = `${depositFolder}/${depositKey}.json`;

    if (!fs.existsSync(filePath)) {
        return reply(`Tiket deposit untuk ${nomor} tidak ditemukan.`);
    }

    let deppo;

    try {
        deppo = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (e) {
        console.error('Gagal membaca tiket deposit:', e);
        return reply('Data tiket deposit rusak atau tidak dapat dibaca.');
    }

    // Pastikan tiket benar-benar milik member yang dimaksud.
    if (deppo.id !== sndr || deppo.ref !== depositKey) {
        return reply('Identitas tiket deposit tidak cocok. Deposit dibatalkan demi keamanan.');
    }

    const ref_sender = deppo.ref;
    const saldo = Number(deppo.total);

    if (!Number.isSafeInteger(saldo) || saldo <= 0) {
        return reply('Jumlah deposit tidak valid.');
    }

    // Kredit saldo dan catat referensi dalam satu penulisan data member.
    const hasil = kreditDepositSekali(sndr, ref_sender, saldo);

    if (hasil === null) {
        return reply('Member tidak ditemukan di database pelanggan.');
    }

    if (!hasil.ok) {
        if (hasil.alasan === 'sudah_diproses') {
            return reply(
                `Deposit ini sudah pernah diproses.\n` +
                `Ref: ${ref_sender}\n` +
                `Saldo saat ini: ${formatmoney(hasil.saldo)}\n` +
                `Saldo tidak ditambahkan ulang.`
            );
        }

        return reply('Deposit gagal diproses: saldo atau nominal tidak valid.');
    }

    const saldoSebelum = hasil.saldoAwal;
    const saldoSesudah = hasil.saldoAkhir;

    const depoPath = './SETTING/DB/TRANSACTION/dataDeposit.json';

    try {
        let depoUser = [];

        if (fs.existsSync(depoPath)) {
            depoUser = JSON.parse(fs.readFileSync(depoPath, 'utf8'));
            if (!Array.isArray(depoUser)) depoUser = [];
        }

        // Hindari log ganda jika perintah pernah dilanjutkan setelah gangguan.
        const sudahAdaLog = depoUser.some(item =>
            item.no_pembayaran === ref_sender &&
            item.buyer === sndr
        );

        if (!sudahAdaLog) {
            const zonaWaktu = global.TIMEZONE ||
                (typeof waktuzone === 'string'
                    ? (waktuzone.startsWith('Asia/') ? waktuzone : `Asia/${waktuzone}`)
                    : 'Asia/Jakarta');

            depoUser.push({
                buyer: sndr,
                status: 'PAID',
                jam: moment().tz(zonaWaktu).format('HH:mm:ss'),
                waktu: moment().tz(zonaWaktu).format('DD/MM/YY'),
                no_pembayaran: ref_sender,
                method: 'MANUAL',
                jumlah: saldo.toString(),
                fee: '0',
                total: saldo.toString(),
                tambah: saldo,
                kurangi: 0,
                saldo_awal: saldoSebelum,
                saldo_akhir: saldoSesudah,
                admin: sender
            });

            const tempLog = `${depoPath}.${process.pid}.tmp`;
            fs.writeFileSync(tempLog, JSON.stringify(depoUser, null, 2), 'utf8');
            fs.renameSync(tempLog, depoPath);
        }
    } catch (e) {
        console.error('Gagal menyimpan log deposit:', e);
    }

    // Bersihkan referensi deposit setelah saldo berhasil dikreditkan.
    ubahUser(sndr, (data) => {
        if (data.deposit === ref_sender) data.deposit = '';
        data.desc_prabayar = '';
        data.status = true;
    });

    // Hapus tiket setelah proses berhasil.
    try {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    } catch (e) {
        console.error('Gagal menghapus tiket deposit:', e);
    }

    await reply(
        `✅ DEPOSIT BERHASIL DISETUJUI\n\n` +
        `Nomor: ${nomor}\n` +
        `Ref: ${ref_sender}\n` +
        `Jumlah: ${formatmoney(saldo)}\n` +
        `Saldo: ${formatmoney(saldoSebelum)} ➜ ${formatmoney(saldoSesudah)}`
    );

    try {
        await AnanthaGanz.sendMessage(sndr, {
            text:
                `Hai *${nomor}*, deposit kamu telah disetujui admin.\n` +
                `Ref: ${ref_sender}\n` +
                `Jumlah: ${formatmoney(saldo)}\n` +
                `Saldo saat ini: ${formatmoney(saldoSesudah)}`
        });
    } catch (e) {
        console.error('Gagal mengirim notifikasi deposit:', e);
    }
}
break;








            
case 'ping': {
    const used = process.memoryUsage();
    const uptime = process.uptime();

    const formatUptime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);
        return `${h}j ${m}m ${s}d`;
    };

    const memory = (used.heapUsed / 1024 / 1024).toFixed(2);

    m.reply(`乂  *SERVER STATUS*

◦ Runtime : ${formatUptime(uptime)}
◦ Memory : ${memory} MB`);
}
break;                  
            
case 'modal': {
    if (m.isGroup || !idshopkuStore.isAdminNumber(sender)) {
        return;
    }

    const axios = require('axios');
    const qs = require('qs');

    const apikey = global.AnanthaCEK;
    const url = 'https://idshopku.com/api/profile';

    try {
        const postedData = qs.stringify({
            api_key: apikey,
            testing: false
        });

        const response = await axios.post(url, postedData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (response.data.success) {
            const data = response.data.data;
            const formattedBalance = formatmoney(data.balance);

            // Baca database member terbaru
            const listmemb = bacaUserTerbaru();

            const totalSaldo = listmemb.reduce(
                (total, member) => total + (Number(member.saldo) || 0),
                0
            );

            const formattedTotalSaldo = formatmoney(totalSaldo);
            const selisih = Number(data.balance) - totalSaldo;
            const formattedSelisih = formatmoney(selisih);

            const message =
                `> MODALKU\n` +
                `> Modal Bot: ${formattedBalance}\n` +
                `> Total Saldo Member: ${formattedTotalSaldo}\n` +
                `> Selisih: ${formattedSelisih}`;

            return m.reply(message);
        }

        return m.reply(
            response.data.message || 'Gagal mendapatkan data profil.'
        );

    } catch (err) {
        console.error('Gagal mengambil data modal:', err);
        return m.reply(
            'Terjadi kesalahan saat mengambil data profil atau membaca data member.'
        );
    }
}
break;

case 'cekinv': {
    const axios = require('axios');
    const qs = require('qs');

    const apikey = global.AnanthaCEK;
    const url = 'https://idshopku.com/api/check-status';

    const orderId = args[0];

    if (!orderId) {
        return m.reply('❗ Harap masukkan Order ID. Contoh: cekinv API25040182543');
    }

    try {
        const postedData = qs.stringify({
            api_key: apikey,
            order_id: orderId
        });

        const response = await axios.post(url, postedData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        if (response.data.success) {
            const data = response.data.data;

            const formattedPrice = Number(data.price).toLocaleString('id-ID', {
                style: 'currency',
                currency: 'IDR'
            });

            let message =
                `*Status Pesanan*\n\n` +
                `Order ID   : ${data.order_id}\n` +
                `Produk     : ${data.product_name} - ${data.variant_name}\n` +
                `Target     : ${data.target_1}${data.target_2 && data.target_2 !== '-' ? ' / ' + data.target_2 : ''}\n` +
                `Harga      : ${formattedPrice}\n` +
                `Status     : ${data.status}\n`;

            if (data.ket) {
                message += `📝 Keterangan: ${data.ket}\n`;
            }

            if (data.success_at) {
                message += `✅ Sukses pada: ${data.success_at}\n`;
            }

            m.reply(message);
        } else {
            m.reply(response.data.message || 'Gagal mendapatkan status pesanan.');
        }

    } catch (err) {
        console.error(err);
        m.reply('Terjadi kesalahan saat mengambil status pesanan.');
    }
}
break;



case 'topup': {
    const axios = require('axios');
    const qs = require('qs');
    const fs = require('fs');
    const moment = require('moment-timezone');

    const apikey = global.AnanthaCEK;
    const lihatRole = cek('level', m.sender);

    const pendingPath = './SETTING/topupPending.json';

    const simpanJSON = (file, data) => {
        const temp = `${file}.${process.pid}.tmp`;
        fs.writeFileSync(temp, JSON.stringify(data, null, 2));
        fs.renameSync(temp, file);
    };

    const bacaPending = () => {
        if (!fs.existsSync(pendingPath)) return {};

        const data = JSON.parse(fs.readFileSync(pendingPath, 'utf8'));

        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw new Error('Format topupPending.json tidak valid');
        }

        return data;
    };

    function renderBuyTemplate(template, values, fallback) {
        let output = typeof template === 'string' && template.trim()
            ? template
            : fallback;

        for (const [key, value] of Object.entries(values)) {
            output = output.split('${' + key + '}').join(String(value ?? '-'));
        }

        return output;
    }

    function simpanRiwayat(data) {
        const file = './SETTING/riwayatids.json';

        try {
            let riwayat = [];

            if (fs.existsSync(file)) {
                riwayat = JSON.parse(fs.readFileSync(file, 'utf8'));

                if (!Array.isArray(riwayat)) riwayat = [];
            }

            riwayat.push(data);
            simpanJSON(file, riwayat);

        } catch (e) {
            console.error('[TOPUP] Gagal menyimpan riwayat:', e);
        }
    }

    async function processOrder() {
        let pending;

        try {
            pending = bacaPending();

            // Cegah transaksi baru saat transaksi lama belum final.
            if (pending[m.sender]) {
                return reply(
                    '> Kamu masih memiliki transaksi topup yang sedang diproses.\n' +
                    '> Silakan cek status transaksi sebelumnya di website atau hubungi Admin.'
                );
            }

            const [variantId, target1, target2 = ''] = text.trim().split(/\s+/);

            if (!variantId || !target1) {
                return reply(
                    '> Format salah\n' +
                    '> Contoh: .topup 234 1234567890'
                );
            }

            const variantRes = await axios.post(
                'https://idshopku.com/api/get-variant',
                qs.stringify({
                    api_key: apikey,
                    testing: false
                }),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    timeout: 30000
                }
            );

            if (!variantRes.data || variantRes.data.success !== true) {
                return reply('> Gagal mengambil data layanan.');
            }

            const allVariants = variantRes.data.data;
            const selected = allVariants.find(x => x.id == variantId);

            if (!selected) {
                return reply('> Layanan tidak ditemukan.');
            }

            const hargaDasar = Number(selected.harga_platinum);
            const hargaGold = hargaDasar;

            if (!Number.isSafeInteger(hargaDasar) || hargaDasar <= 0) {
                return reply('> Harga layanan tidak valid.');
            }

            const markup = Number(idshopkuStore.getMarkup(lihatRole)) || 0;
            const harga = Math.round(hargaDasar * (1 + markup / 100));

            if (!Number.isSafeInteger(harga) || harga <= 0) {
                return reply('> Perhitungan harga tidak valid.');
            }

            const saldoUser = Number(cek('saldo', m.sender)) || 0;

            if (saldoUser < harga) {
                return reply('> Saldo tidak mencukupi.');
            }

            const transaksiRef =
                `TOPUP-${Date.now()}-${String(m.sender).replace(/[^a-zA-Z0-9]/g, '').slice(-12)}`;

            // Simpan kunci transaksi sebelum debit.
            pending[m.sender] = {
                transaksiRef,
                status: 'preparing',
                variantId: String(variantId),
                target1,
                target2,
                harga,
                hargaGold,
                produk: selected.name,
                waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss')
            };

            simpanJSON(pendingPath, pending);

            // Potong saldo satu kali berdasarkan referensi transaksi.
            const debit = debitSaldoTransaksi(m.sender, transaksiRef, harga);

            if (!debit || !debit.ok) {
                delete pending[m.sender];
                simpanJSON(pendingPath, pending);

                if (debit?.alasan === 'saldo_kurang') {
                    return reply('> Saldo tidak mencukupi.');
                }

                return reply(
                    '> Saldo tidak dapat dipotong atau referensi transaksi sudah digunakan.\n' +
                    '> Silakan hubungi Admin.'
                );
            }

            pending[m.sender].status = 'submitting';
            pending[m.sender].saldoAwal = debit.saldoAwal;
            pending[m.sender].saldoAkhir = debit.saldoAkhir;
            simpanJSON(pendingPath, pending);

            const payload = {
                api_key: apikey,
                testing: false,
                variant_id: variantId,
                target_1: target1
            };

            if (target2) {
                payload.target_2 = target2;
            }

            const orderRes = await axios.post(
                'https://idshopku.com/api/order',
                qs.stringify(payload),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    timeout: 30000
                }
            );

            // Refund hanya jika server secara eksplisit menolak pesanan.
            if (!orderRes.data || orderRes.data.success !== true) {
                const refund = refundSaldoTransaksi(m.sender, transaksiRef);

                if (refund?.ok) {
                    delete pending[m.sender];
                    simpanJSON(pendingPath, pending);

                    return reply(
                        '> Gagal membuat pesanan: ' +
                        (orderRes.data?.message || 'Respons API tidak valid.') +
                        '\n> Saldo sudah dikembalikan.'
                    );
                }

                pending[m.sender].status = 'unknown';
                simpanJSON(pendingPath, pending);

                return reply(
                    '> Pesanan ditolak, tetapi refund belum berhasil.\n' +
                    '> Silakan hubungi Admin.'
                );
            }

            const order = orderRes.data.data;

            if (!order || !order.order_id) {
                pending[m.sender].status = 'unknown';
                simpanJSON(pendingPath, pending);

                return reply(
                    '> Respons pesanan tidak lengkap.\n' +
                    '> Saldo belum dikembalikan otomatis. Hubungi Admin.'
                );
            }

            const prefixTransaksi = String(
                idshopkuStore.getTransactionPrefix() || 'TRX'
            ).trim();

            const idAsli = String(order.order_id);
            const invoiceId = `${prefixTransaksi}${idAsli.replace(/^TRX/i, '')}`;

            pending[m.sender].status = 'checking';
            pending[m.sender].orderId = order.order_id;
            pending[m.sender].invoiceId = invoiceId;
            simpanJSON(pendingPath, pending);

            await reply(
                `> PESANAN BERHASIL DIBUAT\n\n` +
                `> ID: ${invoiceId}\n` +
                `> Produk: ${order.product_name || selected.name} - ${order.variant_name || '-'}\n` +
                `> Tujuan: ${target1} ${target2}\n` +
                `> Harga: ${formatmoney(harga)}\n` +
                `> Status: ${order.status}`
            );

            let status = order.status;
            let res = order;

            // Pantau status pesanan.
            while (status === 'Processing') {
                await new Promise(resolve => setTimeout(resolve, 3000));

                const statusRes = await axios.post(
                    'https://idshopku.com/api/check-status',
                    qs.stringify({
                        api_key: apikey,
                        testing: false,
                        order_id: order.order_id
                    }),
                    {
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded'
                        },
                        timeout: 30000
                    }
                );

                if (!statusRes.data || statusRes.data.success !== true) {
                    continue;
                }

                res = statusRes.data.data || res;
                status = res.status;
            }

            // Pesanan dibatalkan provider.
            if (status === 'Canceled') {
                const refund = refundSaldoTransaksi(m.sender, transaksiRef);

                if (!refund || !refund.ok) {
                    pending[m.sender].status = 'unknown';
                    simpanJSON(pendingPath, pending);

                    return reply(
                        '> Pesanan dibatalkan, tetapi refund belum berhasil.\n' +
                        '> Silakan hubungi Admin.'
                    );
                }

                const saldoAwal = refund.saldoAwal;
                const saldoAkhir = refund.saldoAkhir;

                const namaProduk = res.variant_name || selected.name || '-';

                simpanRiwayat({
                    user: m.sender,
                    produk: namaProduk,
                    harga,
                    modal: hargaGold,
                    keuntungan: 0,
                    order_id: res.order_id || order.order_id,
                    invoice_id: invoiceId,
                    status: 'Canceled',
                    tujuan: target1,
                    sn: '-',
                    jenis: 'refund',
                    saldo_awal: saldoAwal,
                    saldo_akhir: saldoAkhir,
                    keterangan: `Refund pesanan ${namaProduk}`,
                    waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss')
                });

                const laporanBatal = renderBuyTemplate(
                    idshopkuStore.getBuyCancelTemplate(),
                    {
                        invoiceId,
                        saldoAwal: formatmoney(saldoAwal),
                        harga: formatmoney(harga),
                        saldoAkhir: formatmoney(saldoAkhir)
                    },
                    `> PESANAN DIBATALKAN\n\n` +
                    `> ID: ${invoiceId}\n` +
                    `> Saldo Awal: ${formatmoney(saldoAwal)}\n` +
                    `> Refund: ${formatmoney(harga)}\n` +
                    `> Saldo Akhir: ${formatmoney(saldoAkhir)}`
                );

                delete pending[m.sender];
                simpanJSON(pendingPath, pending);

                return reply(laporanBatal);
            }

            if (status !== 'Success') {
                pending[m.sender].status = 'unknown';
                simpanJSON(pendingPath, pending);

                return reply(
                    `> PESANAN STATUS ${status || 'UNKNOWN'}\n\n` +
                    `> ID: ${invoiceId}\n` +
                    `> Saldo sudah dipotong: ${formatmoney(harga)}\n` +
                    `> Silakan cek status di website.`
                );
            }

            // Pesanan berhasil.
            const selesai = selesaikanSaldoTransaksi(m.sender, transaksiRef);

            if (!selesai || !selesai.ok) {
                pending[m.sender].status = 'unknown';
                simpanJSON(pendingPath, pending);

                return reply(
                    '> Pesanan berhasil, tetapi pencatatan saldo belum selesai.\n' +
                    '> Hubungi Admin.'
                );
            }

            const saldoAwal = Number(pending[m.sender].saldoAwal);
            const saldoAkhir = Number(cek('saldo', m.sender)) || 0;
            const keuntungan = harga - hargaGold;

            const namaProduk =
                res.variant_name ||
                order.variant_name ||
                selected.name ||
                '-';

            const sn = res.ket || '-';

            const laporan = renderBuyTemplate(
                idshopkuStore.getBuySuccessTemplate(),
                {
                    namaProduk,
                    invoiceId,
                    sn,
                    saldoAwal: formatmoney(saldoAwal),
                    harga: formatmoney(harga),
                    saldoAkhir: formatmoney(saldoAkhir)
                },
                `> PESANAN SELESAI\n\n` +
                `> Produk: ${namaProduk}\n` +
                `> Status: Success\n` +
                `> Trx ID: #${invoiceId}\n` +
                `> SN: ${sn}\n\n` +
                `> MUTASI SALDO\n` +
                `> Saldo Awal: ${formatmoney(saldoAwal)}\n` +
                `> Dikurangi: ${formatmoney(harga)}\n` +
                `> Saldo Akhir: ${formatmoney(saldoAkhir)}`
            );

            simpanRiwayat({
                user: m.sender,
                produk: namaProduk,
                harga,
                modal: hargaGold,
                keuntungan,
                order_id: res.order_id || order.order_id,
                invoice_id: invoiceId,
                status: 'Success',
                tujuan: target1,
                sn,
                jenis: 'debit',
                saldo_awal: saldoAwal,
                saldo_akhir: saldoAkhir,
                keterangan: `Pembelian ${namaProduk}`,
                waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss')
            });

            delete pending[m.sender];
            simpanJSON(pendingPath, pending);

            if (idshopkuStore.getShowInvoiceImage()) {
                try {
                    await generateInvoiceImage({
                        inv: invoiceId,
                        ket: namaProduk,
                        get: `${target1} ${target2}`.trim(),
                        pay: formatmoney(harga),
                        time: moment().tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss'),
                        sn,
                        saldoAwal: formatmoney(saldoAwal),
                        saldoAkhir: formatmoney(saldoAkhir),
                        caption: laporan,
                        sender: m.sender
                    });
                } catch (err) {
                    console.error('[INVOICE] Gagal mengirim gambar:', err);
                    await reply(laporan, { mentions: [m.sender] });
                }
            } else {
                await reply(laporan, { mentions: [m.sender] });
            }

            const nomorAdmin = String(
                idshopkuStore.getAdminNumber() || ''
            ).replace(/[^0-9]/g, '');

            if (nomorAdmin) {
                const jidAdmin = `${nomorAdmin}@s.whatsapp.net`;

                const laporanAdmin =
                    `> NOTIFIKASI TRANSAKSI BERHASIL\n\n` +
                    `> User: ${m.sender}\n` +
                    `> Produk: ${namaProduk}\n` +
                    `> Tujuan: ${target1} ${target2}\n` +
                    `> Harga Jual: ${formatmoney(harga)}\n` +
                    `> Modal: ${formatmoney(hargaGold)}\n` +
                    `> Keuntungan: ${formatmoney(keuntungan)}\n` +
                    `> Order ID: ${invoiceId}\n` +
                    `> Status: Success`;

                try {
                    await AnanthaGanz.sendMessage(jidAdmin, {
                        text: laporanAdmin
                    });
                } catch (err) {
                    console.error('[TOPUP] Gagal mengirim laporan Admin:', err);
                }
            }

            return;

        } catch (err) {
            console.error('[TOPUP TRANSACTION]', err);

            // Jangan refund otomatis jika request mengalami timeout.
            // Server mungkin sudah menerima pesanan.
            try {
                pending = bacaPending();

                if (pending[m.sender]) {
                    pending[m.sender].status = 'unknown';
                    simpanJSON(pendingPath, pending);
                }
            } catch (saveError) {
                console.error('[TOPUP] Gagal menyimpan status transaksi:', saveError);
            }

            return reply(
                '> Terjadi kendala saat memproses pesanan.\n' +
                '> Saldo mungkin sudah dipotong. Jangan ulangi transaksi.\n' +
                '> Silakan cek status di website atau hubungi Admin.'
            );
        }
    }

    await processOrder();
}
break;





case 'buy': {
    const axios = require('axios');
    const qs = require('qs');
    const fs = require('fs');
    const moment = require('moment-timezone');

    const apikey = global.AnanthaCEK;
    const lihatRole = cek('level', m.sender);

    const pendingPath = './SETTING/pendingBuy.json';

    const simpanPending = (data) => {
        const temp = `${pendingPath}.${process.pid}.tmp`;

        fs.writeFileSync(temp, JSON.stringify(data, null, 2));
        fs.renameSync(temp, pendingPath);
    };

    if (!fs.existsSync(pendingPath)) {
        fs.writeFileSync(pendingPath, JSON.stringify({}, null, 2));
    }

    let pending;

    try {
        pending = JSON.parse(fs.readFileSync(pendingPath, 'utf8'));

        if (!pending || typeof pending !== 'object' || Array.isArray(pending)) {
            throw new Error('Format pendingBuy.json tidak valid');
        }
    } catch (e) {
        console.error('[BUY] Gagal membaca pending:', e);
        return reply('> Data transaksi pending bermasalah. Hubungi Admin.');
    }

    if (pending[m.sender]) {
        return reply("> Kamu masih punya transaksi pending, ketik 'N' untuk membatalkan.");
    }

    const [variantId, target1, target2 = ''] = text.trim().split(/\s+/);

    if (!variantId || !target1) {
        return reply('> Format salah\nContoh: .buy 234 1234567890');
    }

    try {
        const variantRes = await axios.post(
            'https://idshopku.com/api/get-variant',
            qs.stringify({
                api_key: apikey,
                testing: false
            }),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                timeout: 30000
            }
        );

        if (!variantRes.data || variantRes.data.success !== true) {
            return reply('> Gagal mengambil data layanan.');
        }

        const allVariants = variantRes.data.data;
        const selected = allVariants.find(x => x.id == variantId);

        if (!selected) {
            return reply('> Layanan tidak ditemukan.');
        }

        const hargaDasar = Number(selected.harga_platinum);

        if (!Number.isSafeInteger(hargaDasar) || hargaDasar <= 0) {
            return reply('> Harga layanan tidak valid.');
        }

        const markup = Number(idshopkuStore.getMarkup(lihatRole)) || 0;
        const harga = Math.round(hargaDasar * (1 + markup / 100));

        if (!Number.isSafeInteger(harga) || harga <= 0) {
            return reply('> Perhitungan harga tidak valid.');
        }

        const transaksiRef =
            `BUY-${Date.now()}-${String(m.sender).replace(/[^a-zA-Z0-9]/g, '').slice(-12)}`;

        pending[m.sender] = {
            transaksiRef,
            status: 'pending',
            variantId: String(variantId),
            target1,
            target2,
            harga,
            hargaGold: hargaDasar,
            produk: selected.name,
            waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss')
        };

        simpanPending(pending);

        return reply(
            `──〔 *KONFIRMASI ORDER* 〕──\n\n` +
            `*» Layanan :* ${selected.name} - ${selected.code}\n` +
            `*» Tujuan :* ${target1} ${target2 || ''}\n` +
            `*» Harga :* ${formatmoney(harga)}\n\n` +
            `Untuk melanjutkan pesanan balas *Y* dan untuk pembayaran melalui Barcode balas *QRIS* dan untuk membatalkan balas *N*`
        );

    } catch (e) {
        console.error('[BUY]', e);
        return reply('> Error: gagal mengambil data produk.');
    }
}
break;


case 'y':
case 'n': {
    const fs = require('fs');
    const qs = require('qs');
    const axios = require('axios');
    const moment = require('moment-timezone');

    const pendingPath = './SETTING/pendingBuy.json';

    if (!fs.existsSync(pendingPath)) {
        return reply('> Tidak ada transaksi pending.');
    }

    const pending = JSON.parse(fs.readFileSync(pendingPath, 'utf8'));
    const orderData = pending[m.sender];

    if (!orderData) {
        return reply('> Tidak ada transaksi pending.');
    }

    const simpanPending = () => {
        const temp = `${pendingPath}.${process.pid}.tmp`;

        fs.writeFileSync(temp, JSON.stringify(pending, null, 2));
        fs.renameSync(temp, pendingPath);
    };

    function renderBuyTemplate(template, values, fallback) {
        let output = typeof template === 'string' && template.trim()
            ? template
            : fallback;

        for (const [key, value] of Object.entries(values)) {
            output = output.split('${' + key + '}').join(String(value ?? '-'));
        }

        return output;
    }

    function simpanRiwayat(data) {
        const file = './SETTING/riwayatids.json';

        try {
            let riwayat = [];

            if (fs.existsSync(file)) {
                riwayat = JSON.parse(fs.readFileSync(file, 'utf8'));

                if (!Array.isArray(riwayat)) {
                    riwayat = [];
                }
            }

            riwayat.push(data);

            const temp = `${file}.${process.pid}.tmp`;
            fs.writeFileSync(temp, JSON.stringify(riwayat, null, 2));
            fs.renameSync(temp, file);

        } catch (e) {
            console.error('Gagal menyimpan riwayat:', e);
        }
    }

    // Batalkan hanya jika pesanan belum mulai diproses.
    if (command === 'n') {
        if (['submitting', 'checking', 'unknown'].includes(orderData.status)) {
            return reply(
                '> Pesanan sudah masuk proses pengiriman atau pengecekan.\n' +
                '> Pembatalan melalui bot tidak diizinkan agar saldo tidak bermasalah.'
            );
        }

        const saldoSekarang = Number(cek('saldo', m.sender)) || 0;

        const templateBatal = renderBuyTemplate(
            idshopkuStore.getBuyCancelTemplate(),
            {
                invoiceId: '-',
                saldoAwal: formatmoney(saldoSekarang),
                harga: formatmoney(0),
                saldoAkhir: formatmoney(saldoSekarang)
            },
            `> PESANAN DIBATALKAN\n\n` +
            `> ID: -\n` +
            `> Saldo Awal: ${formatmoney(saldoSekarang)}\n` +
            `> Refund: ${formatmoney(0)}\n` +
            `> Saldo Akhir: ${formatmoney(saldoSekarang)}`
        );

        delete pending[m.sender];
        simpanPending();

        return reply(templateBatal);
    }

    if (command === 'y') {
        // Jangan izinkan konfirmasi ulang.
        if (['submitting', 'checking', 'unknown'].includes(orderData.status)) {
            return reply(
                '> Pesanan ini sudah pernah dikirim ke server atau sedang dicek.\n' +
                '> Jangan konfirmasi ulang. Silakan cek status pesanan di website.'
            );
        }

        const apikey = global.AnanthaCEK;
        const harga = Number(orderData.harga);
        const hargaGold = Number(orderData.hargaGold) || 0;
        const target1 = orderData.target1;
        const target2 = orderData.target2 || '';

        if (!Number.isSafeInteger(harga) || harga <= 0) {
            return reply('> Harga pesanan tidak valid. Silakan hubungi Admin.');
        }

        if (!target1 || !orderData.variantId) {
            return reply('> Data pesanan tidak lengkap. Silakan hubungi Admin.');
        }

        const saldoUser = Number(cek('saldo', m.sender)) || 0;

        if (saldoUser < harga) {
            delete pending[m.sender];
            simpanPending();

            return reply('> Saldo tidak mencukupi saat konfirmasi.');
        }

        // Buat referensi unik dan simpan sebelum debit.
        if (!orderData.transaksiRef) {
            orderData.transaksiRef =
                `BUY-${Date.now()}-${String(m.sender).replace(/[^a-zA-Z0-9]/g, '').slice(-12)}`;

            simpanPending();
        }

        const transaksiRef = orderData.transaksiRef;

        // Potong saldo satu kali saja.
        const debit = debitSaldoTransaksi(m.sender, transaksiRef, harga);

        if (!debit || !debit.ok) {
            if (debit?.alasan === 'saldo_kurang') {
                return reply('> Saldo tidak mencukupi.');
            }

            return reply(
                '> Transaksi ini sudah pernah diproses atau saldo tidak dapat dipotong.\n' +
                '> Jangan ulangi konfirmasi. Silakan cek status transaksi.'
            );
        }

        // Tandai sebelum mengirim request ke API.
        orderData.status = 'submitting';
        orderData.saldoAwal = debit.saldoAwal;
        orderData.saldoAkhir = debit.saldoAkhir;
        simpanPending();

        try {
            const payload = {
                api_key: apikey,
                testing: false,
                variant_id: orderData.variantId,
                target_1: target1
            };

            if (target2) {
                payload.target_2 = target2;
            }

            const orderRes = await axios.post(
                'https://idshopku.com/api/order',
                qs.stringify(payload),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded'
                    },
                    timeout: 30000
                }
            );

            // Refund hanya jika API secara eksplisit menolak pesanan.
            if (!orderRes.data || orderRes.data.success !== true) {
                const refund = refundSaldoTransaksi(m.sender, transaksiRef);

                if (refund?.ok) {
                    delete pending[m.sender];
                    simpanPending();

                    return reply(
                        '> Gagal membuat pesanan: ' +
                        (orderRes.data?.message || 'Respons API tidak valid.') +
                        '\n> Saldo sudah dikembalikan.'
                    );
                }

                orderData.status = 'unknown';
                simpanPending();

                return reply(
                    '> API menolak pesanan, tetapi pengembalian saldo belum berhasil.\n' +
                    '> Jangan ulangi transaksi. Hubungi Admin.'
                );
            }

            const order = orderRes.data.data;

            if (!order || !order.order_id) {
                orderData.status = 'unknown';
                simpanPending();

                return reply(
                    '> Respons pesanan tidak lengkap. Saldo belum dikembalikan otomatis.\n' +
                    '> Silakan hubungi Admin untuk pengecekan.'
                );
            }

            const prefixTransaksi = String(
                idshopkuStore.getTransactionPrefix() || 'TRX'
            ).trim();

            const idAsli = String(order.order_id);
            const invoiceId = `${prefixTransaksi}${idAsli.replace(/^TRX/i, '')}`;

            // Simpan ID pesanan sebelum proses pengecekan.
            orderData.status = 'checking';
            orderData.orderId = order.order_id;
            orderData.invoiceId = invoiceId;
            simpanPending();

            const sentMsg = await AnanthaGanz.sendMessage(from, {
                text:
                    `──〔 *PROSESSING* 〕──\n` +
                    `*» Trx ID :* ${invoiceId}\n` +
                    `*» Layanan :* ${orderData.produk}\n` +
                    `*» Status :* ${order.status}\n\n` +
                    `_Pesanan kamu sedang diproses..._`
            });

            let currentStatus = order.status;
            let finalData = order;

            // Pantau status menggunakan ID asli API.
            while (currentStatus === 'Processing') {
                await new Promise(resolve => setTimeout(resolve, 1000));

                const statusRes = await axios.post(
                    'https://idshopku.com/api/check-status',
                    qs.stringify({
                        api_key: apikey,
                        testing: false,
                        order_id: order.order_id
                    }),
                    {
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded'
                        },
                        timeout: 30000
                    }
                );

                if (!statusRes.data || statusRes.data.success !== true) {
                    continue;
                }

                finalData = statusRes.data.data || finalData;
                currentStatus = finalData.status;
            }

            // Pesanan dibatalkan provider: refund satu kali.
            if (currentStatus === 'Canceled') {
                const refund = refundSaldoTransaksi(m.sender, transaksiRef);

                if (!refund || !refund.ok) {
                    orderData.status = 'unknown';
                    simpanPending();

                    return reply(
                        '> Pesanan dibatalkan provider, tetapi refund belum berhasil.\n' +
                        '> Silakan hubungi Admin.'
                    );
                }

                const saldoAwal = refund.saldoAwal;
                const saldoAkhir = refund.saldoAkhir;

                simpanRiwayat({
                    user: m.sender,
                    produk: finalData.variant_name || orderData.produk || '-',
                    harga,
                    modal: hargaGold,
                    keuntungan: 0,
                    order_id: finalData.order_id || order.order_id,
                    invoice_id: invoiceId,
                    status: 'Canceled',
                    tujuan: target1,
                    sn: '-',
                    jenis: 'refund',
                    saldo_awal: saldoAwal,
                    saldo_akhir: saldoAkhir,
                    keterangan: `Refund pesanan ${orderData.produk || '-'}`,
                    waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss')
                });

                const laporanBatal = renderBuyTemplate(
                    idshopkuStore.getBuyCancelTemplate(),
                    {
                        invoiceId,
                        saldoAwal: formatmoney(saldoAwal),
                        harga: formatmoney(harga),
                        saldoAkhir: formatmoney(saldoAkhir)
                    },
                    `> PESANAN DIBATALKAN\n\n` +
                    `> ID: ${invoiceId}\n` +
                    `> Saldo Awal: ${formatmoney(saldoAwal)}\n` +
                    `> Refund: ${formatmoney(harga)}\n` +
                    `> Saldo Akhir: ${formatmoney(saldoAkhir)}`
                );

                delete pending[m.sender];
                simpanPending();

                await AnanthaGanz.sendMessage(from, {
                    text: laporanBatal,
                    edit: sentMsg.key
                });

                return;
            }

            // Jika status bukan Success atau Canceled, jangan ubah saldo.
            if (currentStatus !== 'Success') {
                orderData.status = 'unknown';
                simpanPending();

                return reply(
                    `> Status pesanan belum final: ${currentStatus || 'Tidak diketahui'}\n` +
                    `> Saldo tetap tercatat terpotong.\n` +
                    `> Silakan cek status di website dan jangan ulangi konfirmasi.`
                );
            }

            // Tandai debit selesai agar tidak bisa di-refund ulang.
            const selesai = selesaikanSaldoTransaksi(m.sender, transaksiRef);

            if (!selesai || !selesai.ok) {
                orderData.status = 'unknown';
                simpanPending();

                return reply(
                    '> Pesanan berhasil, tetapi pencatatan saldo belum selesai.\n' +
                    '> Silakan hubungi Admin.'
                );
            }

            const saldoAwal = Number(orderData.saldoAwal);
            const saldoAkhir = Number(cek('saldo', m.sender)) || 0;

            const namaProduk =
                finalData.variant_name ||
                orderData.produk ||
                '-';

            const sn = finalData.ket || '-';
            const keuntungan = harga - hargaGold;

            const laporan = renderBuyTemplate(
                idshopkuStore.getBuySuccessTemplate(),
                {
                    namaProduk,
                    invoiceId,
                    sn,
                    saldoAwal: formatmoney(saldoAwal),
                    harga: formatmoney(harga),
                    saldoAkhir: formatmoney(saldoAkhir)
                },
                `> PESANAN SELESAI\n\n` +
                `> Produk: ${namaProduk}\n` +
                `> Status: Success\n` +
                `> Trx ID: #${invoiceId}\n` +
                `> SN: ${sn}\n\n` +
                `> MUTASI SALDO\n` +
                `> Saldo Awal: ${formatmoney(saldoAwal)}\n` +
                `> Dikurangi: ${formatmoney(harga)}\n` +
                `> Saldo Akhir: ${formatmoney(saldoAkhir)}`
            );

            simpanRiwayat({
                user: m.sender,
                produk: namaProduk,
                harga,
                modal: hargaGold,
                keuntungan,
                order_id: finalData.order_id || order.order_id,
                invoice_id: invoiceId,
                status: 'Success',
                tujuan: target1,
                sn,
                jenis: 'debit',
                saldo_awal: saldoAwal,
                saldo_akhir: saldoAkhir,
                keterangan: `Pembelian ${namaProduk}`,
                waktu: moment().tz('Asia/Jakarta').format('YYYY-MM-DD HH:mm:ss')
            });

            // Hapus pending setelah transaksi sukses tercatat.
            delete pending[m.sender];
            simpanPending();

            if (idshopkuStore.getShowInvoiceImage()) {
                try {
                    await generateInvoiceImage({
                        inv: invoiceId,
                        ket: namaProduk,
                        get: `${target1} ${target2}`.trim(),
                        pay: formatmoney(harga),
                        time: moment().tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm:ss'),
                        sn,
                        saldoAwal: formatmoney(saldoAwal),
                        saldoAkhir: formatmoney(saldoAkhir),
                        caption: laporan,
                        sender: m.sender
                    });
                } catch (err) {
                    console.error('[INVOICE] Gagal mengirim gambar:', err);

                    await reply(laporan, {
                        mentions: [m.sender]
                    });
                }
            } else {
                await reply(laporan, {
                    mentions: [m.sender]
                });
            }

            // Notifikasi transaksi ke Admin BotStore.
            const nomorAdmin = String(
                idshopkuStore.getAdminNumber() || ''
            ).replace(/[^0-9]/g, '');

            if (nomorAdmin) {
                const jidAdmin = `${nomorAdmin}@s.whatsapp.net`;

                const laporanAdmin =
                    `> NOTIFIKASI TRANSAKSI BERHASIL\n\n` +
                    `> User: ${m.sender}\n` +
                    `> Produk: ${namaProduk}\n` +
                    `> Tujuan: ${target1} ${target2}\n` +
                    `> Harga Jual: ${formatmoney(harga)}\n` +
                    `> Modal: ${formatmoney(hargaGold)}\n` +
                    `> Keuntungan: ${formatmoney(keuntungan)}\n` +
                    `> Order ID: ${invoiceId}\n` +
                    `> Status: Success`;

                try {
                    await AnanthaGanz.sendMessage(jidAdmin, {
                        text: laporanAdmin
                    });
                } catch (err) {
                    console.error('Gagal mengirim laporan Admin BotStore:', err);
                }
            }

            return;

        } catch (err) {
            console.error('[BUY TRANSACTION]', err);

            // Jangan refund otomatis jika request mengalami timeout/error.
            // Bisa jadi pesanan sudah dibuat oleh server.
            orderData.status = 'unknown';
            simpanPending();

            return reply(
                '> Terjadi kendala saat menghubungi server.\n' +
                '> Saldo sudah dipotong dan transaksi ditahan untuk pengecekan.\n' +
                '> Jangan tekan Y kembali. Silakan cek status di website atau hubungi Admin.'
            );
        }
    }
}
break;

       
case 'rekapbot': {
    const fs = require('fs')
    const moment = require('moment-timezone')
    const path = './SETTING/riwayatids.json'

    if (!fs.existsSync(path)) {
        return m.reply('Belum ada data transaksi.')
    }

    let riwayat

    try {
        riwayat = JSON.parse(fs.readFileSync(path))
        if (!Array.isArray(riwayat)) throw new Error('Format salah')
    } catch {
        return m.reply('Gagal membaca file riwayat transaksi.')
    }

    const now = moment().tz('Asia/Jakarta')
    const formatmoney = n => 'Rp' + Number(n || 0).toLocaleString('id-ID')

    const filterBy = unit => {
        return riwayat.filter(t =>
            t.waktu &&
            moment(t.waktu, 'YYYY-MM-DD HH:mm:ss', true).isValid() &&
            moment(t.waktu, 'YYYY-MM-DD HH:mm:ss').isSame(now, unit)
        )
    }

    const hitungRekap = data => {
        const transaksi = data
            .filter(t => t.jenis === 'debit')
            .reduce((a, b) => a + Number(b.harga || 0), 0)

        const refund = data
            .filter(t => t.jenis === 'refund')
            .reduce((a, b) => a + Number(b.harga || 0), 0)

        const keuntungan = data.reduce(
            (a, b) => a + Number(b.keuntungan || 0), 0
        )

        const userUnik = [...new Set(data.map(t => t.user).filter(Boolean))]

        return {
            transaksi,
            refund,
            keuntungan,
            total: data.length,
            user: userUnik.length
        }
    }

    const harian = hitungRekap(filterBy('day'))
    const mingguan = hitungRekap(filterBy('week'))
    const bulanan = hitungRekap(filterBy('month'))
    const tahunan = hitungRekap(filterBy('year'))

    const teks =
`REKAP TRANSAKSI

HARIAN (${now.format('YYYY-MM-DD')})
> Total   : ${formatmoney(harian.transaksi)}
> Refund  : ${formatmoney(harian.refund)}
> Untung  : ${formatmoney(harian.keuntungan)}
> Order   : ${harian.total}
> User    : ${harian.user}

MINGGUAN (Minggu ke-${now.format('W')})
> Total   : ${formatmoney(mingguan.transaksi)}
> Refund  : ${formatmoney(mingguan.refund)}
> Untung  : ${formatmoney(mingguan.keuntungan)}
> Order   : ${mingguan.total}
> User    : ${mingguan.user}

BULANAN (${now.format('MMMM YYYY')})
> Total   : ${formatmoney(bulanan.transaksi)}
> Refund  : ${formatmoney(bulanan.refund)}
> Untung  : ${formatmoney(bulanan.keuntungan)}
> Order   : ${bulanan.total}
> User    : ${bulanan.user}

TAHUNAN (${now.format('YYYY')})
> Total   : ${formatmoney(tahunan.transaksi)}
> Refund  : ${formatmoney(tahunan.refund)}
> Untung  : ${formatmoney(tahunan.keuntungan)}
> Order   : ${tahunan.total}
> User    : ${tahunan.user}

Akses pada ${now.format('HH:mm:ss')}`

    m.reply(teks)
}
break

case 'cek': {
    const axios = require('axios');
    const qs = require('qs');

    const apikey = global.AnanthaCEK;
    const url = 'https://idshopku.com/api/get-variant';

    const kodeProduk = text.trim();

    if (!kodeProduk) {
        return reply('Masukkan ID produk.\nContoh: .cek 209');
    }

    try {
        const response = await axios.post(
            url,
            qs.stringify({
                api_key: apikey,
                testing: false
            }),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        const allVariants = response.data.data;

        if (!Array.isArray(allVariants) || allVariants.length === 0) {
            return reply('Produk tidak ditemukan.');
        }

        const produk = allVariants.find(v => v.id == kodeProduk);

        if (!produk) {
            return reply('ID produk tidak ditemukan.');
        }

        const role = cek('level', m.sender);
        const markup = idshopkuStore.getMarkup(role);
        const saldoUser = Number(cek('saldo', m.sender) || 0);

        const hargaDasar = Number(produk.harga_platinum);

        const harga = Math.round(
            hargaDasar * (1 + markup / 100)
        );

        const bisaDibeli = saldoUser >= harga;
        const kekurangan = bisaDibeli ? 0 : harga - saldoUser;

        const output =
`ID: ${produk.id}
Nama: ${produk.name}
Role: ${role}
Harga: ${formatmoney(harga)}
Saldo: ${formatmoney(saldoUser)}
F
${
    bisaDibeli
        ? 'Status: Bisa dibeli'
        : `Status: Tidak cukup saldo\nKekurangan: ${formatmoney(kekurangan)}`
}`;

        reply(output, {
            mentions: [m.sender]
        });

    } catch (e) {
        console.error(e);
        reply('Gagal mengambil data produk.');
    }
}
break;

case 'total': {
    const axios = require('axios');
    const qs = require('qs');

    const apikey = global.AnanthaCEK;
    const url = 'https://idshopku.com/api/get-variant';

    const idList = text.split(/\s+/)
        .map(i => i.trim())
        .filter(i => i !== '');

    if (idList.length === 0) {
        return reply('Masukkan ID produk. Contoh: .total 101 102 102 103');
    }

    try {
        const response = await axios.post(
            url,
            qs.stringify({
                api_key: apikey,
                testing: false
            }),
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            }
        );

        const allVariants = response.data.data;

        if (!Array.isArray(allVariants)) {
            return reply('Gagal mengambil data produk.');
        }

        const role = cek('level', m.sender);
        const markup = idshopkuStore.getMarkup(role);
        const saldoUser = Number(cek('saldo', m.sender) || 0);

        // Hitung jumlah setiap ID
        const countMap = {};

        idList.forEach(id => {
            countMap[id] = (countMap[id] || 0) + 1;
        });

        let totalHarga = 0;
        let detail = '> RINCIAN TOTAL HARGA\n\n';

        for (const [id, jumlah] of Object.entries(countMap)) {
            const item = allVariants.find(v => v.id == id);

            if (!item) {
                detail += `ID ${id} tidak ditemukan.\n`;
                continue;
            }

            const hargaDasar = Number(item.harga_platinum);

            const harga = Math.round(
                hargaDasar * (1 + markup / 100)
            );

            const subtotal = harga * jumlah;
            totalHarga += subtotal;

            detail += `${item.name} x${jumlah} = ${formatmoney(subtotal)}\n`;
        }

        detail += `\nSaldo Anda: ${formatmoney(saldoUser)}\n`;

        if (saldoUser >= totalHarga) {
            detail += 'Status: Bisa dibeli.\n';
        } else {
            const kekurangan = totalHarga - saldoUser;

            detail += 'Status: Saldo tidak cukup.\n';
            detail += `Kekurangan: ${formatmoney(kekurangan)}\n`;
        }

        detail += `\nTotal Harga: ${formatmoney(totalHarga)}`;

        reply(detail.trim());

    } catch (err) {
        console.error(err);
        reply('Gagal mengambil data produk.');
    }
}
break;

case 'digitaltrx': {
    const fs = require('fs')
    const { createCanvas, loadImage } = require('canvas')

    const trxId = text.trim()

    if (!trxId) {
        return reply('Contoh: .digitaltrx IDZN123456')
    }

    const riwayatPath = './SETTING/riwayatids.json'

    if (!fs.existsSync(riwayatPath)) {
        return reply('Tidak ada data transaksi.')
    }

    let semuaData

    try {
        semuaData = JSON.parse(fs.readFileSync(riwayatPath))

        if (!Array.isArray(semuaData)) {
            return reply('Gagal membaca data transaksi.')
        }
    } catch (e) {
        console.error(e)
        return reply('Gagal membaca data transaksi.')
    }

    const data = semuaData.find(x => x.order_id === trxId)

    if (!data) {
        return reply('Transaksi tidak ditemukan.')
    }

    const invoiceData = {
        ket: data.produk,
        inv: data.order_id,
        get: data.tujuan,
        pay: formatmoney(data.harga),
        time: data.waktu,
        saldoAwal: formatmoney(data.saldo_awal),
        saldoAkhir: formatmoney(data.saldo_akhir),
        sn: data.sn || '-'
    }

    async function generateInvoiceImage(data) {
        const template = await loadImage('./template/invoice.png')
        const canvas = createCanvas(template.width, template.height)
        const ctx = canvas.getContext('2d')

        ctx.drawImage(template, 0, 0)

        ctx.font = 'bold 64px sans-serif'
        ctx.fillStyle = '#ffffff'
        ctx.textAlign = 'center'
        ctx.fillText(data.inv, 720, 350)

        ctx.textAlign = 'start'
        ctx.font = 'bold 45px sans-serif'

        ctx.fillText(data.ket || '-', 550, 550)
        ctx.fillText(data.get || '-', 550, 650)
        ctx.fillText(data.pay, 550, 750)
        ctx.fillText(data.time || '-', 550, 850)

        // Membungkus teks serial number
        const maxWidth = 750
        const words = (data.sn || '-').split(' ')
        let line = ''
        let y = 950

        for (let i = 0; i < words.length; i++) {
            const testLine = line + words[i] + ' '
            const { width } = ctx.measureText(testLine)

            if (width > maxWidth && line) {
                ctx.fillText(line, 550, y)
                line = words[i] + ' '
                y += 40
            } else {
                line = testLine
            }
        }

        if (line) {
            ctx.fillText(line, 550, y)
        }

        ctx.font = 'bold 38px sans-serif'
        ctx.fillText(data.saldoAwal, 550, y + 60)
        ctx.fillText(data.saldoAkhir, 1050, y + 60)

        const dir = './invoice'

        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true })
        }

        const outputPath = `${dir}/inv-${data.inv}.png`
        const out = fs.createWriteStream(outputPath)
        const stream = canvas.createPNGStream()

        stream.pipe(out)

        return new Promise((resolve, reject) => {
            out.on('finish', () => resolve(outputPath))
            out.on('error', reject)
        })
    }

    try {
        const invoicePath = await generateInvoiceImage(invoiceData)
        const media = fs.readFileSync(invoicePath)

        await AnanthaGanz.sendMessage(m.chat, {
            image: media,
            caption: `✅ Berikut invoice digital dari transaksi *${trxId}*`,
            mentions: [m.sender]
        })

    } catch (e) {
        console.error(e)
        reply('Gagal membuat invoice digital.')
    }
}
break

case 'mutasibot': {
    const fs = require('fs')
    const path = './SETTING/riwayatids.json'

    if (!fs.existsSync(path)) {
        return reply('Belum ada riwayat transaksi tersimpan.')
    }

    let db

    try {
        db = JSON.parse(fs.readFileSync(path))

        if (!Array.isArray(db)) {
            return reply('Format data riwayat transaksi tidak valid.')
        }
    } catch (e) {
        console.error(e)
        return reply('Gagal membaca riwayat transaksi.')
    }

    const target = text.trim()

    const nomorTarget = target
        ? (target.includes('@s.whatsapp.net')
            ? target
            : `${target.replace(/[^0-9]/g, '')}@s.whatsapp.net`)
        : m.sender

    const riwayatUser = db
        .filter(item => item.user === nomorTarget)
        .slice(-100)
        .reverse()

    if (riwayatUser.length === 0) {
        return reply('Tidak ditemukan riwayat transaksi untuk nomor tersebut.')
    }

    const toMoney = n => 'Rp' + Number(n || 0).toLocaleString('id-ID')
    const splitId = nomorTarget.split('@')[0]

    let teks =
`📄 Riwayat Transaksi (Max 100)
Untuk: @${splitId}
────────────────────────────`

    riwayatUser.forEach((item, i) => {
        teks += `
${i + 1}.
Produk     : ${item.produk || '-'}
Status     : ${item.status || '-'} (${item.jenis || '-'})
Order ID   : ${item.order_id || '-'}
Tujuan     : ${item.tujuan || '-'}
Harga      : ${toMoney(item.harga)}
Sisa Saldo : ${toMoney(item.saldo_akhir)}
SN         : ${item.sn || '-'}
Waktu      : ${item.waktu || '-'}
────────────────────────────`
    })

    reply(teks.trim(), {
        mentions: [nomorTarget]
    })
}
break    


case 'get': {
    if (!text) {
        return reply("⚠️ Masukkan kode produk!\nContoh: .get ml");
    }

    const axios = require("axios");
    const qs = require("qs");

    const Api_Key = global.AnanthaCEK;
    const matchedCode = text.trim().toLowerCase();

    try {
        const headers = {
            api_key: Api_Key,
            Accept: "application/json",
            "Content-Type": "application/x-www-form-urlencoded"
        };

        // Ambil data produk dan variant
        const [productResponse, variantResponse] = await Promise.all([
            axios.post(
                "https://idshopku.com/api/get-product",
                qs.stringify({ testing: false }),
                { headers }
            ),
            axios.post(
                "https://idshopku.com/api/get-variant",
                qs.stringify({ testing: false }),
                { headers }
            )
        ]);

        if (
            productResponse.data?.success !== true ||
            variantResponse.data?.success !== true
        ) {
            return reply("❌ Gagal mengambil data produk dan variant.");
        }

        const products = productResponse.data.data || [];
        const variants = variantResponse.data.data || [];

        // Cari produk berdasarkan kode
        const product = products.find(
            item => String(item.code).toLowerCase() === matchedCode
        );

        if (!product) {
            return reply("⚠️ Produk tidak ditemukan.");
        }

        // Cari variant berdasarkan kode produk
        const filteredServices = variants.filter(
            item => String(item.code).toLowerCase() === matchedCode
        );

        if (!filteredServices.length) {
            return reply("⚠️ Variant produk belum tersedia.");
        }

        // Urutkan harga termurah
        filteredServices.sort(
            (a, b) =>
                Number(a.harga_platinum) - Number(b.harga_platinum)
        );

        // Ambil role dan markup BotStore
        const role = cek("level", m.sender);

        const markupCollector =
            Number(idshopkuStore.getMarkup("collector z")) || 0;

        const markupJagoan =
            Number(idshopkuStore.getMarkup("jagoan z")) || 0;

        // Susun daftar variant
        let productsText = "";

        filteredServices.forEach(service => {
            const hargaDasar = Number(service.harga_platinum) || 0;

            const hargaCollector = Math.round(
                hargaDasar * (1 + markupCollector / 100)
            );

            const hargaJagoan = Math.round(
                hargaDasar * (1 + markupJagoan / 100)
            );

            productsText +=
                `💎 *${service.name}*\n` +
                `> Kode: ${service.id}\n` +
                `> RESELLER: ${formatmoney(hargaCollector)}\n` +
                `> UMUM: ${formatmoney(hargaJagoan)}\n` +
                `====================\n`;
        });

        // Ambil template dari pengaturan BotStore
        const websiteTemplate =
            idshopkuStore.getProductListTemplate();

        // Template default jika belum ada pengaturan
        const defaultTemplate = [
            "╭━━━〔 DAFTAR PRODUK IDSHOPKU 〕━━━╮",
            "┃ Produk: {{product}}",
            "┃ Rolemu: {{role}}",
            "┃ Total Variant: ${totalProduk}",
            "┣━━━━━━━━━━━━━━━━━━━━",
            "",
            "${daftarProduk}",
            "",
            "╰━━━━━━━━━━━━━━━━━━━━╯",
            "Format: .buy KODE ID [Server]",
            "Contoh: .buy 978 12345678 1234"
        ].join("\n");

        const template =
            typeof websiteTemplate === "string" &&
            websiteTemplate.trim()
                ? websiteTemplate
                : defaultTemplate;

        // Ganti placeholder template
        const message = template
            .split("{{product}}").join(
                String(product.title).toUpperCase()
            )
            .split("{{category}}").join(
                String(product.title).toUpperCase()
            )
            .split("{{role}}").join(String(role))
            .split("{{totalProduk}}").join(
                String(filteredServices.length)
            )
            .split("${totalProduk}").join(
                String(filteredServices.length)
            )
            .split("{{products}}").join(productsText)
            .split("{{daftarProduk}}").join(productsText)
            .split("${daftarProduk}").join(productsText);

        return reply(message);

    } catch (err) {
        console.error(
            "❌ Error get product:",
            err.response?.data || err.message
        );

        return reply(
            "❌ Terjadi kesalahan saat mengambil data produk."
        );
    }
}
break;

case 'backupfile': {

    try {
        const zipPath = await createBackupZip();
        const buffer = fs.readFileSync(zipPath);

        await AnanthaGanz.sendMessage(m.chat, {
            document: buffer,
            fileName: `store-backup.zip`,
            mimetype: 'application/zip'
        });

        fs.unlinkSync(zipPath);
        console.log("✔ Backup berhasil dikirim & file zip dihapus.");

    } catch (err) {
        console.error(err);
        m.reply("❌ Gagal membuat backup.");
    }
}
break;

case 'mlid': {
    const axios = require('axios');
    const [user_id, zone_id] = text.trim().split(' ');

    if (!user_id || !zone_id) {
        return reply(`❌ Format salah!\nContoh: .cekganda 1374117562 15661`);
    }

    try {
        const res = await axios.get(`https://cekid.zannstore.com/v2/first-topup?api_req=8epdW&user_id=${user_id}&zone_id=${zone_id}`);
        const data = res.data;

        if (data.status !== 'success') {
            return reply(`❌ Gagal mengambil data:\n${data.msg || 'Terjadi kesalahan'}`);
        }

        // Ambil info akun dan list first topup
        const { nickname, id, zone, country_flag, country, first_topup = [] } = data;

        const gandaList = first_topup.map((item) => {
            const icon = item.status === 'Active' ? '✅' : '❌';
            return `• ${item.denom} : ${icon}`;
        }).join('\n') || 'Data tidak tersedia.';

        const teks = `
📥 *CEK GANDA FIRST TOPUP MLBB*

👤 *Nickname:* ${nickname}
🆔 *User ID:* ${id}
🌐 *Zone ID:* ${zone}
🌍 *Negara:* ${country_flag} ${country}

📌 *Status First Topup Ganda:*
${gandaList}

━━━━━━━━━━━━━━━━━━━━`.trim();

        return reply(teks);
    } catch (e) {
        console.error('Error di .cekganda:', e.message);
        return reply('❌ Terjadi kesalahan saat mengambil data.');
    }
}
break;
     // PAYMENT GATEWAY 
                
            default:
              

if (budy) {
    const cleanedBudy = budy.replace(/[()\s]+/g, " ").trim();

    const match = cleanedBudy.match(/^(\d{0,})\s(\d{0,})$/);

    if (match) {
        // Proses ZANNSTORE
        const userId = match[1];
        const zoneId = match[2];

        try {
            const response = await fetch(
                `https://cekid.zannstore.com/v2/region-ml?api_req=8epdW&user_id=${userId}&zone_id=${zoneId}`
            );

            const data = await response.json();

            if (data.status === "success") {
                const userData = data.data;
                const nicknameUser = userData.nickname || "Tidak ditemukan";
                const countryFlag = userData.country_flag || "✅";

                console.log("Request berhasil:", data);

                await AnanthaGanz.sendMessage(m.chat, {
                    react: {
                        text: countryFlag,
                        key: m.key
                    }
                });
            } else {
                console.log("Data tidak ditemukan atau status error:", data);

                await AnanthaGanz.sendMessage(m.chat, {
                    react: {
                        text: "❌",
                        key: m.key
                    }
                });
            }
        } catch (error) {
            console.error("Error:", error);

            await AnanthaGanz.sendMessage(m.chat, {
                react: {
                    text: "❌",
                    key: m.key
                }
            });
        }
    }


const axios = require("axios");
const qs = require("qs");

const Api_Key = global.AnanthaCEK;
const lihatRole = cek("level", m.sender);
const matchedCategory = budy.trim();

try {
    const response = await axios.post(
        "https://idshopku.com/api/get-variant",
        qs.stringify({
            api_key: Api_Key,
            testing: false
        }),
        {
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            validateStatus: status => status !== 401
        }
    );

    if (response.data && response.data.success === true) {
        const services = response.data.data || [];

        const filteredServices = services.filter(
            svc => String(svc.code).toLowerCase() === matchedCategory.toLowerCase()
        );

        if (filteredServices.length === 0) return;

        filteredServices.sort(
            (a, b) => Number(a.harga_platinum) - Number(b.harga_platinum)
        );

        // Markup harga
        const markup = idshopkuStore.getMarkup(lihatRole);
        const markupCollector = idshopkuStore.getMarkup("collector z");

        // Pengaturan Harga Member dari dashboard
        const tampilHargaMember = idshopkuStore.getShowMemberPrices();

        let productsText = "";

        filteredServices.forEach(service => {
            const hargaDasar = Number(service.harga_platinum);

            const hargaUmum = Math.round(
                hargaDasar * (1 + markup / 100)
            );

            productsText +=
                `💎 *${service.name}*\n` +
                `> Kode: ${service.id}\n` +
                `> UMUM: ${formatmoney(hargaUmum)}\n`;

            if (tampilHargaMember) {
                const hargaCollector = Math.round(
                    hargaDasar * (1 + markupCollector / 100)
                );

                productsText +=
                    `> COLLECTOR Z: ${formatmoney(hargaCollector)}\n`;
            }

            productsText += "====================\n";
        });

        // Template bawaan jika template website kosong
        const defaultTemplate = `*💠 LIST PRODUK {{category}} 💠*
👤 Rolemu: {{role}}

📌 *Ketik PING sebelum order!*
📥 Format: Topup KODE ID [Server]
📝 Contoh: Topup 978 12345678 1234
📝 Contoh: .buy 978 12345678 1234

━━━━━━━━━━━━━━━━━━━━━━

{{products}}`;

        // Ambil template dari dashboard BotStore
        const websiteTemplate = idshopkuStore.getProductListTemplate();

        const template =
            typeof websiteTemplate === "string" && websiteTemplate.trim()
                ? websiteTemplate
                : defaultTemplate;

        // Ganti placeholder
        const message = template
            .split("{{category}}").join(matchedCategory.toUpperCase())
            .split("{{role}}").join(String(lihatRole))
            .split("{{products}}").join(productsText);

        await reply(message);
    }
} catch (error) {
    if (error.response && error.response.status === 401) {
        console.log("[PRODUCT LIST] API key tidak valid atau expired.");
    } else {
        console.log("[PRODUCT LIST] Terjadi kesalahan:", error.message);
    }
}





}
}


    } catch (err) {
        console.log(err);
        let errorMessage = "Halo aDeveloper, ada yang error nih. Jangan lupa diperbaiki ya: " + err;
        AnanthaGanz.sendMessage("62895351419390@s.whatsapp.net", { text: errorMessage });
    }

    async function createBackupZip() {
    const path = require('path')
    const archiver = require('archiver')

    return new Promise((resolve, reject) => {

        const outputPath = path.join(__dirname, 'store-backup.zip')
        const output = fs.createWriteStream(outputPath)

        const archive = archiver('zip', { zlib: { level: 9 } })

        output.on('close', () => {
            console.log(`✔ Backup selesai! Total: ${archive.pointer()} bytes`)
            resolve(outputPath)
        })

        archive.on('error', err => reject(err))

        archive.pipe(output)

        // ===== Folder yang di-backup =====
        const folders = [
            'SETTING/**/*',
            'config.js',
            'session/**/*'
            
        ]

        folders.forEach(f => archive.glob(f))

        // ===== File tunggal =====
        archive.file('config.js', { name: 'config.js' })

        archive.finalize()
    })
}

    
}


let file = require.resolve(__filename)
fs.watchFile(file, () => {
    fs.unwatchFile(file)
    console.log(chalk.redBright(`Update ${__filename}`))
    delete require.cache[file]
    require(file)
})

// ===== FITUR LIST DARI STORE.JS =====

