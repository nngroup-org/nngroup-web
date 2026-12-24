import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getCMSData } from "@/lib/cms-store";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const cms = await getCMSData();
  const { settings } = cms;

  return (
    <div className="min-h-screen bg-[#F5F3EE]">
      <Navbar phone={settings.phone} />

      <section className="bg-[#05261D] py-10 text-white sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.2em] text-[#E5C170] uppercase sm:text-[11px] sm:tracking-[0.22em]">
              <span className="h-[1.5px] w-5 bg-[#E5C170] sm:w-7" />
              <span>CONTACT NN GROUP</span>
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold leading-tight tracking-tight sm:mt-4 sm:text-5xl">
              Speak Directly With Our Global Advisory Team.
            </h1>
            <p className="mt-3 text-[13.5px] leading-relaxed text-white/80 sm:mt-4 sm:text-base">
              Reach out for company setup, express visas, e-commerce, luxury real estate, Makkah
              tea &amp; pilgrim hospitality, or construction &amp; interior design across GCC &amp;
              India.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[20px] bg-gradient-to-br from-[#062C22] to-[#0A4132] p-5 text-white shadow-xl sm:rounded-[24px] sm:p-7">
              <h2 className="text-xl font-bold">Direct Channels</h2>
              <p className="mt-1 text-xs text-white/75">
                Available Saturday – Thursday, 9:00 AM – 7:00 PM GST / IST
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                >
                  <Phone className="h-5 w-5 text-[#E5C170]" />
                  <div>
                    <p className="text-xs text-white/65">Direct Phone</p>
                    <p className="text-sm font-bold">{settings.phone}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                >
                  <MessageCircle className="h-5 w-5 text-[#E5C170]" />
                  <div>
                    <p className="text-xs text-white/65">WhatsApp Priority Desk</p>
                    <p className="text-sm font-bold">{settings.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 p-4 transition hover:bg-white/15"
                >
                  <Mail className="h-5 w-5 text-[#E5C170]" />
                  <div>
                    <p className="text-xs text-white/65">Corporate Email</p>
                    <p className="text-sm font-bold">{settings.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E5C170]" />
                  <div>
                    <p className="text-xs text-white/65">Regional Hubs</p>
                    <p className="text-sm font-bold">{settings.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </div>
  );
}
