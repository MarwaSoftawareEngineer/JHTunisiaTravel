import { useState } from "react";
import { User, Mail, CreditCard } from "lucide-react";
import { Header } from "../components/Header";
import { useLanguage } from "../contexts/LanguageContext";

export default function ProfileForm() {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    day: "",
    month: "",
    year: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <div className="min-h-screen bg-background">
        <Header />

        <div className="w-full flex justify-center items-start bg-gray-100 min-h-screen pt-16">
          <div className="flex gap-8 max-w-7xl w-full">
            {/* LEFT SIDEBAR */}
            <div className="w-80 bg-[#102544] text-white flex flex-col h-48 rounded-2xl shadow-xl">
              <div className="p-6 border-b border-white/10 text-center">
                <h2 className="text-xl font-bold">{t('user')}</h2>
                <p className="text-sm opacity-80">{t('account')}</p>
              </div>

              <div className="flex flex-col text-sm">
                {/* Active item */}
                <div className="flex items-center gap-3 px-5 py-4 bg-[#E8ECF1] text-[#102544] cursor-pointer rounded-t-xl">
                  <User size={18} /> {t('profile')}
                </div>

                {/* Normal items */}
                <div className="flex items-center gap-3 px-5 py-4 bg-white text-[#102544] border-b border-gray-200 cursor-pointer hover:bg-gray-100">
                  <Mail size={18} /> {t('notifications')}
                </div>

                <div className="flex items-center gap-3 px-5 py-4 bg-white text-[#102544] cursor-pointer hover:bg-gray-100 rounded-b-xl">
                  <CreditCard size={18} /> {t('savedCards')}
                </div>
              </div>
            </div>

            {/* FORMULAIRE */}
            <div className="flex-1 flex flex-col justify-center items-start">
              <div className="w-full max-w-4xl bg-white p-10 rounded-2xl shadow">
              <h2 className="text-2xl font-bold mb-6">{t('personalInformation')}</h2>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <label className="block mb-1 text-sm">{t('firstName')}</label>
                  <input
                    name="firstname"
                    value={form.firstname}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm">{t('lastName')}</label>
                  <input
                    name="lastname"
                    value={form.lastname}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3"
                  />
                </div>
              </div>

              <h2 className="text-xl font-semibold mb-4">{t('contactDetails')}</h2>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div>
                  <label className="block mb-1 text-sm">{t('emailAddress')}</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm">{t('mobilePhone')}</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border rounded-xl p-3"
                  />
                </div>
              </div>

              <h2 className="text-xl font-semibold mb-4">{t('dateOfBirth')}</h2>

              <div className="grid grid-cols-3 gap-6 mb-10">
                <select
                  name="day"
                  value={form.day}
                  onChange={handleChange}
                  className="border rounded-xl p-3"
                >
                  <option value="">{t('day')}</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>

                <select
                  name="month"
                  value={form.month}
                  onChange={handleChange}
                  className="border rounded-xl p-3"
                >
                  <option value="">{t('month')}</option>
                  <option value="01">{t('january')}</option>
                  <option value="02">{t('february')}</option>
                  <option value="03">{t('march')}</option>
                  <option value="04">{t('april')}</option>
                  <option value="05">{t('may')}</option>
                  <option value="06">{t('june')}</option>
                  <option value="07">{t('july')}</option>
                  <option value="08">{t('august')}</option>
                  <option value="09">{t('september')}</option>
                  <option value="10">{t('october')}</option>
                  <option value="11">{t('november')}</option>
                  <option value="12">{t('december')}</option>
                </select>

                <select
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                  className="border rounded-xl p-3"
                >
                  <option value="">{t('year')}</option>
                  {Array.from({ length: 100 }, (_, i) => (
                    <option key={i} value={2024 - i}>
                      {2024 - i}
                    </option>
                  ))}
                </select>
              </div>

              <button className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition">
                {t('save')}
              </button>

              <div className="mt-10 text-red-600 cursor-pointer font-medium">
                {t('deleteAccount')}
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      <footer className="border-t bg-muted/30 w-full">
        <div className="px-4 py-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-3xl">🇹🇳</span>
            <h3 className="text-xl font-playfair font-bold text-primary">
              {t('appName')}
            </h3>
          </div>
          <p className="text-muted-foreground text-sm">
            {t('copyright')}
          </p>
        </div>
      </footer>
    </div>
  );
}
