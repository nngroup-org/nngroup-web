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
    <div className="min-h-screen bg-[#F7F4EE] text-[#141413]">
      <Navbar phone={settings.phone} overlay />

      <section className="border-b border-[#E6DFD3] bg-[#EFEAE1] pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-[#787268] uppercase">
              <span>CONTACT NN GROUP</span>
              <span className="h-[1px] w-10 bg-[#C7BEB0]" />
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.06] tracking-[-0.025em] text-[#141413] sm:text-5xl">
              Speak Directly With Our Global Advisory Team.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#5F5A52] sm:text-base">
              Reach out for travel &amp; hospitality, real estate, commerce, business
              solutions, Tea for Madinah, or design-build across Malaysia, GCC &amp; India.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[26px] bg-[#161514] p-7 text-white shadow-xl">
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#F0D28C] uppercase">
                DIRECT CHANNELS
              </p>
              <h2 className="mt-2 text-xl font-bold">Regional Concierge Desk</h2>
              <p className="mt-1 text-xs text-white/65">
                Available Saturday – Thursday, 9:00 AM – 7:00 PM GST / IST / MYT
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E5C170]/50 hover:bg-white/10"
                >
                  <Phone className="h-5 w-5 text-[#F0D28C]" />
                  <div>
                    <p className="text-xs text-white/60">Direct Phone</p>
                    <p className="text-sm font-bold">{settings.phone}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E5C170]/50 hover:bg-white/10"
                >
                  <MessageCircle className="h-5 w-5 text-[#F0D28C]" />
                  <div>
                    <p className="text-xs text-white/60">WhatsApp Priority Desk</p>
                    <p className="text-sm font-bold">{settings.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-[#E5C170]/50 hover:bg-white/10"
                >
                  <Mail className="h-5 w-5 text-[#F0D28C]" />
                  <div>
                    <p className="text-xs text-white/60">Corporate Email</p>
                    <p className="text-sm font-bold">{settings.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F0D28C]" />
                  <div>
                    <p className="text-xs text-white/60">Regional Hubs</p>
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
