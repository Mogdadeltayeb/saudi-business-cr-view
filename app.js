const registrationData = {
  disclaimer: "المركز السعودي للتنافسية والأعمال غير مسؤول عن أي نقص أو اختلاف في البيانات، حيث يتم استرجاع البيانات بالتكامل مع الجهات المعنية.",
  company: {
    name: "شركة سال واي اللوجستية",
    status: "نشط",
    metadata: [
      { label: "نوع المنشأة", value: "شركة" },
      { label: "نوع الشركة", value: "ذات مسؤولية محدودة" },
      { label: "صفات الشركة", value: "شخص واحد" }
    ]
  },
  primaryFields: [
    { label: "نوع السجل", value: "سجل رئيسي", type: "pill" },
    { label: "الرقم الوطني الموحد للمنشأة", value: "7055662493", direction: "ltr" },
    {
      label: "تاريخ قيد السجل التجاري",
      dates: [{ value: "1448-06-22", suffix: "هـ" }, { value: "02-12-2026", suffix: "م" }]
    },
    {
      label: "تاريخ التأكيد السنوي للسجل التجاري",
      dates: [{ value: "1449-07-03", suffix: "هـ" }, { value: "01-12-2027", suffix: "م" }]
    }
  ],
  secondaryFields: [
    { label: "مدينة عنوان الأعمال المعتمدة للمنشأة", value: "الرياض حي الملقا الحمرة" },
    { label: "رقم نسخة السجل التجاري", value: "1", direction: "ltr" },
    { label: "قيمة رأس المال الكلي", value: "100,000.00", type: "currency", direction: "ltr" }
  ],
  contacts: [
    { label: "رقم الجوال", value: "0096656260522", direction: "ltr" },
    { label: "البريد الإلكتروني", value: "Mahgob231@gmail.com", direction: "ltr" },
    { label: "عنوان الموقع الإلكتروني", value: "-", direction: "ltr" }
  ],
  activities: [
    "صناعة الخبز البلدي المحلي 107110",
    "إعداد وتجهيز الحلويات 107182",
    "تأجير الحافلات بسائق 492244",
    "تأجير السيارات بسائق 492250"
  ],
  additionalActivities: 22,
  managers: ["محجوب خوجلي محجوب خوجلي"],
  footerLinks: ["الأسئلة الشائعة", "الشروط والأحكام", "سياسة الخصوصية"],
  copyright: "جميع الحقوق محفوظة للمركز السعودي للتنافسية والأعمال 2026 . الإصدار 1.1.9"
};

const text = (value) => document.createTextNode(value);

function renderField(field) {
  const wrapper = document.createElement("div");
  wrapper.className = "field";
  const label = document.createElement("span");
  label.className = "field-label";
  label.textContent = field.label;
  const value = document.createElement("span");
  value.className = "field-value";
  if (field.direction) value.dir = field.direction;

  if (field.type === "pill") {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = field.value;
    value.append(pill);
  } else if (field.dates) {
    value.classList.add("date-pair");
    field.dates.forEach((date) => {
      const chip = document.createElement("span");
      chip.className = "date-chip";
      const number = document.createElement("b");
      number.dir = "ltr";
      number.textContent = date.value;
      chip.append(number, text(date.suffix));
      value.append(chip);
    });
  } else if (field.type === "currency") {
    const currency = document.createElement("span");
    currency.className = "currency";
    const amount = document.createElement("span");
    amount.dir = "ltr";
    amount.textContent = field.value;
    const mark = document.createElement("span");
    mark.className = "currency-mark";
    mark.textContent = "ر.س";
    currency.append(amount, mark);
    value.append(currency);
  } else {
    value.textContent = field.value;
  }
  wrapper.append(label, value);
  return wrapper;
}

document.getElementById("disclaimer").textContent = registrationData.disclaimer;
document.getElementById("company-name").textContent = registrationData.company.name;
document.getElementById("company-status").textContent = registrationData.company.status;

const metadata = document.getElementById("metadata");
registrationData.company.metadata.forEach((item) => {
  const entry = document.createElement("span");
  entry.className = "metadata-item";
  const label = document.createElement("span");
  label.textContent = item.label;
  const value = document.createElement("span");
  value.className = "pill";
  value.textContent = item.value;
  entry.append(label, value);
  metadata.append(entry);
});

[
  ["primary-fields", registrationData.primaryFields],
  ["secondary-fields", registrationData.secondaryFields],
  ["contact-fields", registrationData.contacts]
].forEach(([id, fields]) => {
  const container = document.getElementById(id);
  fields.forEach((field) => container.append(renderField(field)));
});

const activities = document.getElementById("activities-list");
registrationData.activities.forEach((activity) => {
  const chip = document.createElement("span");
  chip.className = "activity-chip";
  chip.textContent = activity;
  activities.append(chip);
});
const more = document.createElement("a");
more.className = "activity-more";
more.href = "#";
more.textContent = `+ ${registrationData.additionalActivities} نشاطاً آخر`;
activities.append(more);

const managers = document.getElementById("managers-list");
registrationData.managers.forEach((manager) => {
  const chip = document.createElement("span");
  chip.className = "manager-chip";
  chip.textContent = manager;
  managers.append(chip);
});

const footerLinks = document.getElementById("footer-links");
registrationData.footerLinks.forEach((linkText) => {
  const link = document.createElement("a");
  link.href = "#";
  link.textContent = linkText;
  footerLinks.append(link);
});
document.getElementById("copyright").textContent = registrationData.copyright;

const fontScaleToggle = document.getElementById("font-scale-toggle");
fontScaleToggle.addEventListener("click", () => {
  const isEnabled = document.documentElement.classList.toggle("text-scale-up");
  fontScaleToggle.setAttribute("aria-pressed", String(isEnabled));
});
