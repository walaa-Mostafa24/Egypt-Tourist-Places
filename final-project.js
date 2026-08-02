const places = {
    'سيوة': {
        img: 'images/SIWA.jpg',
        activities: ['زيارة قلعة شالي', 'عين كليوباترا', 'جولة صحراوية']
    },
    'الإسكندرية': {
        img: 'images/ALEX.jpg',
        activities: ['مكتبة الإسكندرية', 'قلعة قايتباي', 'كورنيش']
    },
    'أسوان': {
        img: 'images/ASWAN.jpg',
        activities: ['معبد أبو سمبل', 'جزيرة فيلة', 'السوق النوبي']
    },
    'الأقصر': {
        img: 'images/LUXeR.jpg',
        activities: ['معبد الأقصر', 'بالون طائر', 'معبد الكرنك']
    },
    'الغردقة': {
        img: 'images/HaRGHADA.jpg',
        activities: ['غطس', 'سفاري', 'غوص']
    },
    'شرم الشيخ': {
        img: 'images/SHARM.jpg',
        activities: ['غطس', 'عشاء على الميناء', 'جولة سفاري']
    }
};

let currentStep = 1;
const totalSteps = 3;

function changeDest() {
    const name = document.getElementById('destination').value;
    if (places[name]) {
        document.getElementById('destImage').src = places[name].img;
        document.getElementById('destDisplay').textContent = name;
    }
}

function calculateDays() {
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;
    
    if (start && end) {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        document.getElementById('daysCount').value = diffDays;
        updateDays();
    }
}

function updateDays() {
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    document.getElementById('daysDisplay').textContent = days;
    document.getElementById('actsDisplay').textContent = days;
    
    const start = document.getElementById('startDate').value || 'بداية';
    const end = document.getElementById('endDate').value || 'نهاية';
    document.getElementById('startDisplay').textContent = start;
    document.getElementById('endDisplay').textContent = end;
}

function nextStep() {
    if (currentStep < totalSteps) {
        document.getElementById(`step${currentStep}`).classList.remove('active');
        currentStep++;
        document.getElementById(`step${currentStep}`).classList.add('active');
        
        if (currentStep === 2) {
            generateActivities();
        }
        if (currentStep === 3) {
            generateSummary();
        }
    }
}

function generateActivities() {
    const container = document.getElementById('activities');
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    const dest = document.getElementById('destination').value;
    const acts = places[dest]?.activities || ['استكشاف', 'تناول الطعام', 'جولة'];
    const start = document.getElementById('startDate').value;

    let html = '';
    for (let i = 1; i <= days; i++) {
        const activityIndex = (i - 1) % acts.length;
        const activity = acts[activityIndex];
        
        let dateText = '';
        if (start) {
            const startDate = new Date(start);
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + i - 1);
            dateText = ' (' + currentDate.toLocaleDateString('ar-EG') + ')';
        }
        
        html += `
            <div class="activity-box">
                <h4>اليوم ${i}${dateText}</h4>
                <input type="text" placeholder="نشاط اليوم" value="${activity}" class="act-input" data-day="${i}">
            </div>
        `;
    }
    container.innerHTML = html;
}

function generateSummary() {
    const dest = document.getElementById('destination').value;
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    const start = document.getElementById('startDate').value || 'غير محدد';
    const end = document.getElementById('endDate').value || 'غير محدد';
    const inputs = document.querySelectorAll('.act-input');

    let activitiesText = '';
    inputs.forEach((inp) => {
        if (inp.value.trim()) {
            const day = inp.dataset.day || '1';
            let dateText = '';
            if (start !== 'غير محدد') {
                const startDate = new Date(start);
                const currentDate = new Date(startDate);
                currentDate.setDate(startDate.getDate() + parseInt(day) - 1);
                dateText = ' (' + currentDate.toLocaleDateString('ar-EG') + ')';
            }
            activitiesText += `
                <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <span style="color: #e6ded8; font-weight: bold;">اليوم ${day}${dateText}</span>
                    <span style="color: #bfb2a8;">${inp.value}</span>
                </div>
            `;
        }
    });

    document.getElementById('actsDisplay').textContent = days;

    const destImg = places[dest]?.img || 'images/SIWA.jpg';

    const summaryDiv = document.getElementById('summary');
    summaryDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 500px;
            max-height: 85vh;
            background: rgba(44, 33, 25, 0.92);
            backdrop-filter: blur(20px);
            border-radius: 24px;
            padding: 30px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            border: 1px solid rgba(230, 222, 216, 0.15);
            overflow-y: auto;
            z-index: 9999;
        ">
            <div style="
                background: rgba(230, 222, 216, 0.08);
                border-radius: 16px;
                padding: 20px;
                margin-bottom: 20px;
                text-align: center;
                border: 1px solid rgba(230, 222, 216, 0.08);
            ">
                <div style="
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    margin: 0 auto 10px;
                    background-image: url('${destImg}');
                    background-size: cover;
                    background-position: center;
                    border: 3px solid #8e694f;
                "></div>
                <h3 style="color: #e6ded8; font-size: 22px; margin: 0;">ملخص رحلتك</h3>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px;">
                <div style="background: rgba(230, 222, 216, 0.06); padding: 12px; border-radius: 12px; text-align: center;">
                    <div style="color: #9a7a65; font-size: 12px;">الوجهة</div>
                    <div style="color: #e6ded8; font-weight: bold; font-size: 16px;">${dest}</div>
                </div>
                <div style="background: rgba(230, 222, 216, 0.06); padding: 12px; border-radius: 12px; text-align: center;">
                    <div style="color: #9a7a65; font-size: 12px;">الأيام</div>
                    <div style="color: #e6ded8; font-weight: bold; font-size: 16px;">${days}</div>
                </div>
                <div style="background: rgba(230, 222, 216, 0.06); padding: 12px; border-radius: 12px; text-align: center; grid-column: span 2;">
                    <div style="color: #9a7a65; font-size: 12px;">التاريخ</div>
                    <div style="color: #e6ded8; font-weight: bold; font-size: 16px;">${start} - ${end}</div>
                </div>
            </div>
            
            <div style="background: rgba(230, 222, 216, 0.06); border-radius: 12px; padding: 15px; max-height: 200px; overflow-y: auto;">
                <div style="color: #9a7a65; font-size: 14px; margin-bottom: 10px;">الأنشطة المخططة</div>
                ${activitiesText || '<div style="color: #bfb2a8; text-align: center;">لا توجد أنشطة</div>'}
            </div>
            
            <button onclick="resetPlan()" style="
                background: #8e694f;
                color: white;
                border: none;
                padding: 14px;
                border-radius: 16px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                margin-top: 20px;
                width: 100%;
                transition: 0.3s;
                letter-spacing: 0.5px;
            ">البدء من جديد</button>
        </div>
    `;
}

function resetPlan() {
    if (confirm('هل تريد البدء من جديد؟')) {
        location.reload();
    }
}

document.getElementById('step1').classList.add('active');
updateDays();
// دالة حساب التكلفة
function calculateCost() {
    const days = parseInt(document.getElementById('daysCount').value) || 1;
    const nightPrice = parseFloat(document.getElementById('nightPrice').value) || 0;
    const nights = parseInt(document.getElementById('nightsCount').value) || 0;
    
    // حساب الإقامة (عدد الليالي × سعر الليلة)
    const accommodationCost = nights * nightPrice;
    
    // حساب الأنشطة (جمع أسعار الأنشطة)
    const activityInputs = document.querySelectorAll('.act-price-input');
    let totalActivities = 0;
    activityInputs.forEach(input => {
        const val = parseFloat(input.value) || 0;
        totalActivities += val;
    });
    
    const total = accommodationCost + totalActivities;
    
    // تحديث العرض
    document.getElementById('accommodationCost').textContent = accommodationCost.toFixed(0) + ' ج.م';
    document.getElementById('activitiesCost').textContent = totalActivities.toFixed(0) + ' ج.م';
    document.getElementById('totalCost').textContent = total.toFixed(0) + ' ج.م';
}

// تعديل دالة generateActivities لإضافة حقل السعر
function generateActivities() {
    const container = document.getElementById('activities');
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    const dest = document.getElementById('destination').value;
    const acts = places[dest]?.activities || ['استكشاف', 'تناول الطعام', 'جولة'];
    const start = document.getElementById('startDate').value;

    let html = '';
    for (let i = 1; i <= days; i++) {
        const activityIndex = (i - 1) % acts.length;
        const activity = acts[activityIndex];
        
        let dateText = '';
        if (start) {
            const startDate = new Date(start);
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + i - 1);
            dateText = ' (' + currentDate.toLocaleDateString('ar-EG') + ')';
        }
        
        html += `
            <div class="activity-box">
                <h4 style="color: #3b332e;">اليوم ${i}${dateText}</h4>
                <input type="text" placeholder="نشاط اليوم" value="${activity}" class="act-input" data-day="${i}">
                <div style="display: flex; align-items: center; gap: 8px; margin-top: 5px;">
                    <span style="color: #8e694f; font-size: 12px;">التكلفة:</span>
                    <input type="number" placeholder="السعر" value="200" min="0" step="10" class="act-price-input" data-day="${i}" style="flex: 1; padding: 6px; border-radius: 8px; border: 2px solid #d0c5bc; font-size: 14px;" oninput="calculateCost()">
                    <span style="color: #888; font-size: 12px;">ج.م</span>
                </div>
            </div>
        `;
    }
    container.innerHTML = html;
    
    // أضف مستمعي الأحداث لتحديث التكلفة
    document.querySelectorAll('.act-price-input').forEach(input => {
        input.addEventListener('input', calculateCost);
    });
    
    // أضف مستمع لتغير سعر الليلة وعدد الليالي
    const nightPrice = document.getElementById('nightPrice');
    const nightsCount = document.getElementById('nightsCount');
    if (nightPrice) nightPrice.addEventListener('input', calculateCost);
    if (nightsCount) nightsCount.addEventListener('input', calculateCost);
    
    // حساب أولي
    setTimeout(calculateCost, 100);
}

// تحديث عدد الليالي تلقائياً عند تغيير عدد الأيام
function updateDays() {
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    document.getElementById('daysDisplay').textContent = days;
    document.getElementById('actsDisplay').textContent = days;
    
    // تحديث عدد الليالي (الأيام - 1)
    const nightsInput = document.getElementById('nightsCount');
    if (nightsInput && days > 0) {
        nightsInput.value = days - 1;
    }
    
    const start = document.getElementById('startDate').value || 'بداية';
    const end = document.getElementById('endDate').value || 'نهاية';
    document.getElementById('startDisplay').textContent = start;
    document.getElementById('endDisplay').textContent = end;
    
    // إعادة حساب التكلفة
    calculateCost();
}

// تعديل دالة generateSummary لإضافة التكلفة في الملخص
function generateSummary() {
    const dest = document.getElementById('destination').value;
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    const start = document.getElementById('startDate').value || 'غير محدد';
    const end = document.getElementById('endDate').value || 'غير محدد';
    const inputs = document.querySelectorAll('.act-input');
    const priceInputs = document.querySelectorAll('.act-price-input');

    let activitiesText = '';
    let totalActivitiesCost = 0;
    
    inputs.forEach((inp, index) => {
        if (inp.value.trim()) {
            const day = inp.dataset.day || '1';
            const price = parseFloat(priceInputs[index]?.value) || 0;
            totalActivitiesCost += price;
            
            let dateText = '';
            if (start !== 'غير محدد') {
                const startDate = new Date(start);
                const currentDate = new Date(startDate);
                currentDate.setDate(startDate.getDate() + parseInt(day) - 1);
                dateText = ' (' + currentDate.toLocaleDateString('ar-EG') + ')';
            }
            activitiesText += `
                <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                    <span style="color: #e6ded8; font-weight: bold;">اليوم ${day}${dateText}</span>
                    <span style="color: #bfb2a8;">${inp.value} - ${price.toFixed(0)} ج.م</span>
                </div>
            `;
        }
    });

    // حساب الإقامة
    const nightPrice = parseFloat(document.getElementById('nightPrice').value) || 0;
    const nights = parseInt(document.getElementById('nightsCount').value) || 0;
    const accommodationCost = nights * nightPrice;
    const totalCost = accommodationCost + totalActivitiesCost;

    document.getElementById('actsDisplay').textContent = days;
    const destImg = places[dest]?.img || 'images/SIWA.jpg';

    const summaryDiv = document.getElementById('summary');
    summaryDiv.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 500px;
            max-height: 85vh;
            background: rgba(44, 33, 25, 0.92);
            backdrop-filter: blur(20px);
            border-radius: 24px;
            padding: 30px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
            border: 1px solid rgba(230, 222, 216, 0.15);
            overflow-y: auto;
            z-index: 9999;
        ">
            <div style="
                background: rgba(230, 222, 216, 0.08);
                border-radius: 16px;
                padding: 20px;
                margin-bottom: 20px;
                text-align: center;
                border: 1px solid rgba(230, 222, 216, 0.08);
            ">
                <div style="
                    width: 80px;
                    height: 80px;
                    border-radius: 50%;
                    margin: 0 auto 10px;
                    background-image: url('${destImg}');
                    background-size: cover;
                    background-position: center;
                    border: 3px solid #8e694f;
                "></div>
                <h3 style="color: #e6ded8; font-size: 22px; margin: 0;">ملخص رحلتك</h3>
            </div>
            
            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 20px;">
                <div style="background: rgba(230, 222, 216, 0.06); padding: 12px; border-radius: 12px; text-align: center;">
                    <div style="color: #9a7a65; font-size: 12px;">الوجهة</div>
                    <div style="color: #e6ded8; font-weight: bold; font-size: 16px;">${dest}</div>
                </div>
                <div style="background: rgba(230, 222, 216, 0.06); padding: 12px; border-radius: 12px; text-align: center;">
                    <div style="color: #9a7a65; font-size: 12px;">الأيام</div>
                    <div style="color: #e6ded8; font-weight: bold; font-size: 16px;">${days}</div>
                </div>
                <div style="background: rgba(230, 222, 216, 0.06); padding: 12px; border-radius: 12px; text-align: center;">
                    <div style="color: #9a7a65; font-size: 12px;">الإجمالي</div>
                    <div style="color: #e6ded8; font-weight: bold; font-size: 16px;">${totalCost.toFixed(0)} ج.م</div>
                </div>
            </div>
            
            <div style="background: rgba(230, 222, 216, 0.06); border-radius: 12px; padding: 15px; max-height: 200px; overflow-y: auto;">
                <div style="color: #9a7a65; font-size: 14px; margin-bottom: 10px;">الأنشطة المخططة</div>
                ${activitiesText || '<div style="color: #bfb2a8; text-align: center;">لا توجد أنشطة</div>'}
                
                <div style="border-top: 1px solid rgba(255,255,255,0.1); margin-top: 10px; padding-top: 10px;">
                    <div style="display: flex; justify-content: space-between; color: #e6ded8;">
                        <span>🏨 الإقامة (${nights} ليلة)</span>
                        <span>${accommodationCost.toFixed(0)} ج.م</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; color: #e6ded8; font-weight: bold; font-size: 18px; margin-top: 5px; border-top: 2px solid #8e694f; padding-top: 8px;">
                        <span>💰 الإجمالي الكلي</span>
                        <span style="color: #bfb2a8;">${totalCost.toFixed(0)} ج.م</span>
                    </div>
                </div>
            </div>
            
            <button onclick="resetPlan()" style="
                background: #8e694f;
                color: white;
                border: none;
                padding: 14px;
                border-radius: 16px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                margin-top: 20px;
                width: 100%;
                transition: 0.3s;
                letter-spacing: 0.5px;
            ">البدء من جديد</button>
        </div>
    `;
}

// تعديل دالة resetPlan
function resetPlan() {
    if (confirm('هل تريد البدء من جديد؟')) {
        location.reload();
    }
}

// تشغيل الحساب عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // ضبط عدد الليالي
    const days = parseInt(document.getElementById('daysCount').value) || 3;
    const nightsInput = document.getElementById('nightsCount');
    if (nightsInput) {
        nightsInput.value = days - 1;
    }
    calculateCost();
});