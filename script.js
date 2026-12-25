// قاعدة بيانات النباتات - باستخدام صورك المحلية
const plantsData = [
    {
        id: "canna-lily",
        name: "وردة الكنا",
        scientificName: "Canna Lily",
        image: "canna.jpg",
        description: "نبتة استوائية معمرة تتميز بأوراقها الكبيرة العريضة وأزهارها الزاهية بألوان الأحمر، الأصفر، والبرتقالي. تتحمل الحرارة بشكل ممتاز ومناسبة جداً للحدائق الخارجية.",
        sunlight: "شمس كاملة مباشرة (6 ساعات أو أكثر يومياً).",
        watering: "ري منتظم وغزير في الصيف للحفاظ على رطوبة التربة، ويقلل في الشتاء.",
        soil: "تربة خصبة غنية بالمواد العضوية وجيدة التصريف.",
        temperature: "تفضل الأجواء الدافئة والحارة، وقد تذبل أوراقها في الصقيع الشديد."
    },
    {
        id: "aloe-vera",
        name: "الألوفيرا",
        scientificName: "Aloe Vera",
        image: "Aloe Vera.jpg",
        description: "نبات عصاري شهير سهل العناية، يُعرف بفوائده الطبية والتجميلية بفضل الجل الموجود داخل أوراقه السميكة. مثالي للمبتدئين وللأجواء الجافة.",
        sunlight: "ضوء ساطع غير مباشر أو شمس خفيفة في الصباح.",
        watering: "ري قليل؛ تُروى فقط عند جفاف التربة تماماً (غالباً كل 2 إلى 3 أسابيع).",
        soil: "تربة رملية خاصة بالصباريات والعصاريات سريعة التصريف.",
        temperature: "تتحمل الحرارة العالية والجفاف، ويجب حمايتها من البرد الشديد والصقيع."
    }
];

// ==========================================
// كود الصفحة الرئيسية (index.html)
// ==========================================
const plantsContainer = document.getElementById('plantsContainer');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');

if (plantsContainer) {
    function displayPlants(plants) {
        plantsContainer.innerHTML = '';

        if (plants.length === 0) {
            noResults.style.display = 'block';
            return;
        }

        noResults.style.display = 'none';

        plants.forEach(plant => {
            const cardLink = document.createElement('a');
            cardLink.className = 'plant-card';
            cardLink.href = `plant.html?id=${plant.id}`;

            cardLink.innerHTML = `
                <img src="${plant.image}" alt="${plant.name}">
                <div class="plant-card-title">
                    <h2>${plant.name}</h2>
                    <span>${plant.scientificName}</span>
                </div>
            `;

            plantsContainer.appendChild(cardLink);
        });
    }

    displayPlants(plantsData);

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.trim().toLowerCase();
        const filteredPlants = plantsData.filter(plant =>
            plant.name.toLowerCase().includes(searchTerm) ||
            plant.scientificName.toLowerCase().includes(searchTerm)
        );
        displayPlants(filteredPlants);
    });
}

// ==========================================
// كود صفحة التفاصيل (plant.html)
// ==========================================
const plantDetailsContainer = document.getElementById('plantDetailsContainer');

if (plantDetailsContainer) {
    const urlParams = new URLSearchParams(window.location.search);
    const plantId = urlParams.get('id');

    const plant = plantsData.find(p => p.id === plantId);

    if (plant) {
        document.title = `${plant.name} - دليل العناية بالنباتات`;
        plantDetailsContainer.innerHTML = `
            <img src="${plant.image}" alt="${plant.name}">
            <div class="details-content">
                <h2>${plant.name}</h2>
                <span class="scientific-name">${plant.scientificName}</span>
                <p class="plant-description">${plant.description}</p>
                <ul class="care-details">
                    <li><strong>☀️ الإضاءة:</strong> ${plant.sunlight}</li>
                    <li><strong>💧 الري:</strong> ${plant.watering}</li>
                    <li><strong>🌱 التربة:</strong> ${plant.soil}</li>
                    <li><strong>🌡️ الحرارة:</strong> ${plant.temperature}</li>
                </ul>
            </div>
        `;
    } else {
        plantDetailsContainer.innerHTML = `
            <div class="details-content" style="text-align: center;">
                <h2>النبتة غير موجودة</h2>
                <p>عذراً، لم يتم العثور على بيانات هذه النبتة.</p>
            </div>
        `;
    }
}