// Loads sample data into the local database (MONGODB_URI or mongodb://localhost:27017/test).
// WARNING: it empties the users, animals, questions, quizzes, sponsors and experts collections first.
require('../init/db.js')(null, async () => {
    const User = require('../models/user.model');
    const Animal = require('../models/animal.model');
    const Question = require('../models/question.model');
    const Quiz = require('../models/quiz.model');
    const Sponsor = require('../models/sponsor.model');
    const Expert = require('../models/expert.model');
    try {
        await Promise.all([User, Animal, Question, Quiz, Sponsor, Expert].map(m => m.deleteMany({})));

        // Saved one by one so the model's pre("save") hashes the password and creates the token keys.
        const admin = await new User({ name: "Admin", type: "admin", birth_date: "1980-03-10", description: "Administrador do Animalec.", location: { city: "Lisboa", district: "Lisboa", country: "Portugal" }, auth: { username: "admin", password: "admin" } }).save();
        const joana = await new User({ name: "Joana Lemos", type: "user", birth_date: "2014-12-12", description: "Adoro anfíbios!", location: { city: "Lisboa", district: "Lisboa", country: "Portugal" }, auth: { username: "joanalemos", password: "joana123" }, gamification: { points: 221 } }).save();
        await new User({ name: "Rui Silva", type: "user", birth_date: "2013-05-02", location: { city: "Porto", district: "Porto", country: "Portugal" }, auth: { username: "ruisilva", password: "rui123" }, gamification: { points: 40 } }).save();

        const photo = url => [{ types: "photo", url }];
        const a = await Animal.insertMany([
            { name: "tigre", group: "mamífero", level: 1, description: "O tigre é um mamífero carnívoro da família dos felídeos, que habita o continente asiático.", links: photo("https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Walking_tiger_female.jpg/640px-Walking_tiger_female.jpg"), comments: [{ body: "O rei da selva!", user: String(joana._id) }], evaluation: [String(joana._id)] },
            { name: "leão", group: "mamífero", level: 2, description: "Muito popular, principalmente nos continentes africano e asiático. Denominado o rei da selva.", links: photo("https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Lion_waiting_in_Namibia.jpg/640px-Lion_waiting_in_Namibia.jpg") },
            { name: "pardal", group: "ave", level: 1, description: "Também conhecido como pássaro, é uma das aves mais comuns no mundo.", links: photo("https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Passer_domesticus_male_%2815%29.jpg/640px-Passer_domesticus_male_%2815%29.jpg") },
            { name: "cão", group: "mamífero", level: 1, description: "Mamífero carnívoro da família dos canídeos, o mais antigo animal domesticado.", links: photo("https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Collage_of_Nine_Dogs.jpg/640px-Collage_of_Nine_Dogs.jpg") },
            { name: "golfinho", group: "mamífero", level: 3, description: "Mamífero marinho muito inteligente, que vive em grupos.", links: photo("https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Tursiops_truncatus_01.jpg/640px-Tursiops_truncatus_01.jpg") },
            { name: "lince-ibérico", group: "mamífero", level: 4, description: "Felino endémico da Península Ibérica, um dos mais ameaçados do mundo.", links: photo("https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Iberian_Lynx_%28Lynx_pardinus%29%2C_Almuradiel%2C_Spain_%28cropped%29.jpg/640px-Iberian_Lynx_%28Lynx_pardinus%29%2C_Almuradiel%2C_Spain_%28cropped%29.jpg") }
        ]);
        const id = n => String(a.find(x => x.name === n)._id);

        const [ana, miguel] = await Expert.insertMany([
            { name: "Ana Rebelo", title: "Prof. Doutor(a)", institution: "Universidade de Évora", group: "mamífero", specialty: "Felídeos", description: "Investiga a ecologia de grandes felinos há 15 anos.", contacts: { email: "arebelo@exemplo.pt", orcid: "0000-0002-1825-0097" }, animals: [id("tigre"), id("leão"), id("lince-ibérico")], validates_questions: true },
            { name: "Miguel Sousa", title: "Doutor(a)", institution: "Centro de Ciências do Mar", group: "mamífero", specialty: "Cetáceos", contacts: { email: "msousa@exemplo.pt" }, animals: [id("golfinho")], validates_questions: true },
            { name: "Joana Pires", title: "Doutorando(a)", institution: "CIBIO – Universidade do Porto", group: "ave", specialty: "Passeriformes", description: "Monitorização de aves comuns em meio urbano.", contacts: { email: "jpires@exemplo.pt" }, animals: [id("pardal")] }
        ]);

        await Sponsor.insertMany([
            { name: "EcoVerde Energia", type: "empresa", description: "Energia limpa para proteger o habitat dos grandes felinos.", level: "ouro", annual_value: 5000, start_date: "2026-01-01", end_date: "2026-12-31", contacts: { email: "rse@ecoverde.example.pt", phone: "213456789", website: "https://ecoverde.example.pt" }, animals: [id("tigre"), id("lince-ibérico")] },
            { name: "Liga Amigos do Mar", type: "ONG", description: "Pelos oceanos e por quem lá vive.", level: "prata", annual_value: 1500, start_date: "2026-03-01", contacts: { email: "geral@amigosdomar.example.pt" }, animals: [id("golfinho")] },
            { name: "Escola Básica do Alto Minho", type: "instituição", description: "Os nossos alunos adotaram o cão e o pardal!", level: "bronze", annual_value: 250, start_date: "2025-09-15", end_date: "2026-07-31", contacts: { email: "direcao@ebaltominho.example.pt", phone: "258123456" }, animals: [id("pardal"), id("cão")] },
            { name: "Pedro Almeida", type: "particular", level: "bronze", annual_value: 100, start_date: "2025-01-10", end_date: "2025-12-31", contacts: { email: "pedro.almeida@exemplo.pt", phone: "912345678" }, animals: [id("leão")], active: false }
        ]);

        const answers = (correct, ...wrong) => [{ title: correct, description: "", correct: true }, ...wrong.map(w => ({ title: w, description: "", correct: false }))];
        const q = await Question.insertMany([
            { question: "Qual destes animais não é um animal doméstico?", title: "Animais domésticos", description: "Escolhe a opção certa.", type: "Escolha múltipla", group: "mamífero", level: 1, answers: answers("Macaco", "Peixe", "Periquito", "Tartaruga") },
            { question: "Qual é o animal mais alto?", title: "Tamanhos", description: "", type: "Escolha múltipla", group: "mamífero", level: 1, answers: answers("Girafa", "Elefante", "Canguru"), validated_by: String(miguel._id) },
            { question: "O que come essencialmente o tigre?", title: "Alimentação", description: "", type: "Escolha múltipla", group: "mamífero", level: 2, answers: answers("Carne", "Fruta", "Insetos"), validated_by: String(ana._id) },
            { question: "Onde vive o lince-ibérico?", title: "Habitats", description: "", type: "Escolha múltipla", group: "mamífero", level: 2, answers: answers("Península Ibérica", "Savana africana"), validated_by: String(ana._id) }
        ]);

        await Quiz.insertMany([
            { name: "Animais domésticos", level: 1, points: 10, questions: [String(q[0]._id), String(q[1]._id)] },
            { name: "Animais selvagens", level: 2, points: 20, questions: [String(q[2]._id), String(q[3]._id)] }
        ]);

        console.log("Sample data loaded. Admin login: admin / admin");
    } catch (error) {
        console.error(error);
        process.exitCode = 1;
    }
    process.exit();
});
