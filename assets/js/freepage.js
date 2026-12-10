document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-[#2188d9]', 'text-white');
                b.classList.add('bg-white', 'text-slate-700', 'border', 'border-slate-200');
            });
            btn.classList.add('bg-[#2188d9]', 'text-white');
            btn.classList.remove('bg-white', 'text-slate-700', 'border', 'border-slate-200');

            const filter = btn.getAttribute('data-filter');
            items.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    const ageSelect = document.getElementById('age-group');
    const resultBox = document.getElementById('calcium-result');
    if (ageSelect && resultBox) {
        ageSelect.addEventListener('change', () => {
            const val = ageSelect.value;
            let mg = '1.000 mg';
            let packs = '2 kotak Ultra Milk 250ml (600 mg)';
            if (val === '1300') {
                mg = '1.300 mg';
                packs = '2–3 kotak Ultra Milk 250ml (600–900 mg)';
            } else if (val === '1200') {
                mg = '1.200 mg';
                packs = '2 kotak Ultra Milk Low Fat High Calcium 250ml (800 mg)';
            }
            resultBox.innerHTML = `<p class="font-bold">Target Harian: ${mg} Kalsium</p><p class="text-slate-700 mt-1">Setara dengan <strong>${packs}</strong> ditambah asupan makanan bergizi lainnya.</p>`;
        });
    }
});
