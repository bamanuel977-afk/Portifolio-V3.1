import { ArrowUpRight, Github, MapPin } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';
import { profile } from '../data/profile';
import { getActiveSocialLinks } from '../data/socialLinks';
import { usePageSEO } from '../hooks/usePageSEO';

export function ContactPage() {
  usePageSEO({
    title: 'Contact | Amanuel Bereket',
    description:
      'Contact Amanuel Bereket or explore his public repositories on GitHub.',
  });

  const activeLinks = getActiveSocialLinks();

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono text-[#D7FF00]">Contact</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FFFFFF]">
          Get in Touch
        </h1>
        <p className="text-base text-[#A3A3A3] leading-relaxed">
          Send a message using the form below or connect through GitHub.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="lg:col-span-5 space-y-5">
          <div className="p-7 rounded-xl bg-[#101010] hairline-border space-y-5">
            <h2 className="text-base font-semibold text-[#FFFFFF]">Profiles</h2>
            <ul className="space-y-4">
              {activeLinks.map((item) => (
                <li
                  key={item.id}
                  className="pb-4 hairline-b last:border-b-0 last:pb-0"
                >
                  <p className="text-xs font-mono text-[#D7FF00]">{item.label}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#FFFFFF] hover:text-[#D7FF00] transition-colors break-all"
                  >
                    <Github className="w-4 h-4 text-[#A3A3A3] shrink-0" />
                    <span>{item.handle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D7FF00] shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-xl bg-[#101010] hairline-border flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#D7FF00] shrink-0 mt-1" />
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-[#FFFFFF]">Location</h2>
              <p className="text-sm text-[#A3A3A3]">{profile.location}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
