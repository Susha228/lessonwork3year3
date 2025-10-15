import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { transporter, sendEmail } from './mailer.js'; 
import { v4 } from 'uuid';

const app = express();
const PORT = 3000;

app.use(
    cors({
        origin: "*",
        methods: 'GET, PATCH, POST, DELETE, PUT'
    })
)
dotenv.config()
app.use(express.json());

const USERS = [
    {
        name: 'Иван',
        email: 'bachclarino@gmail.com',
        isConfirmed: false,
        token: ''
    },

    {
        name: 'Игорь',
        email: 'example@gmail.com',
        isConfirmed: false,
        token: ''
    },

    {
        name: 'Маргарита',
        email: 'example2@gmail.com',
        isConfirmed: false,
        token: ''
    }
]

app.get('/post-link', async (req, res) => {
    try {
        USERS.forEach(async user => {
            const token = v4();
            const confirmLink = `http://localhost:3000/confirm/${token}`;
            user.token = token;

            const obj = {
                to: user.email,
                subject: `Привет, ${user.name}`,
                html: `<p>Нажми <a href="${confirmLink}">сюда</a>, чтобы подтвердить регистрацию.</p>`
            };

            await sendEmail(obj);
        });

        res.send('Письма отправлены');
    } catch (error) {
        console.log(error);
        res.status(500).send('Ошибка отправки');
    }
});

app.get('/confirm/:token', async (req, res) => {
    const { token } = req.params
    const user = USERS.find(user => user.token == token)

    if (!user) {
        return res.status(404).send('Пользователь не найден или токен недействителен');
    }

    user.isConfirmed = true;
    user.token = '';
    res.send(`Спасибо, ${user.name}! Вы успешно подтвердили кредит на 10000000000000000000000000000000000000000000000000000000000000000 долларов.`);
    console.log(user)
})



app.listen(PORT, () => {
    console.log(`Server listen port: ${PORT}`)
})