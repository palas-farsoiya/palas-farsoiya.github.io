import { CalendarDays, ExternalLink, Linkedin, Mail } from 'lucide-react';
import { contact, links } from '@/data/site';

const Hero = () => {
  const quickLinks = [
    { name: 'Google Scholar', href: links.googleScholar, icon: ExternalLink },
    ...(links.orcid ? [{ name: 'ORCID', href: links.orcid, icon: ExternalLink }] : []),
    { name: 'LinkedIn', href: links.linkedin, icon: Linkedin },
    { name: 'Appointment', href: links.appointment, icon: CalendarDays },
    { name: 'Contact', href: `mailto:${contact.email}`, icon: Mail },
  ];

  return (
    <section className="py-1 sm:py-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="lg:col-span-7 xl:col-span-8">
            <h1 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl">
              Dr. Palas Kumar Farsoiya
            </h1>

            <div className="mt-4 prose prose-sm max-w-none space-y-2">
              <p>
                I am an Assistant Professor in the Department of Chemical Engineering at{' '}
                <a
                  href="https://iitr.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  IIT Roorkee
                </a>, where I lead Farsoiya Lab. My research is on the physics of fluid interfaces: how waves, drops, bubbles, and surfactants exchange mass and momentum, and how these small-scale processes control the behavior of larger multiphase systems.
              </p>

              <p>
                I did my PhD at{' '}
                <a
                  href="https://www.iitb.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  IIT Bombay
                </a>, working on the theory and simulation of free and forced interfacial waves, and was a postdoctoral researcher at{' '}
                <a
                  href="https://www.princeton.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Princeton University
                </a>, using direct numerical simulations to study turbulent multiphase flows such as bubble-mediated gas transfer, breaking waves, and drop breakup. At IIT Roorkee, the group has built numerical methods for surfactant-laden interfaces and applied them to Marangoni spreading and surfactant-modified waves and bubbles.
              </p>

              <p>
                Our long-term focus is Faraday waves: the standing waves that appear on a fluid interface when it is shaken vertically. A Faraday wave field can trap, steer, and organize droplets and particles that interact with it. Because the field is built up by past interactions, the system carries a memory of its own history, and that memory shapes its future motion. Combining high-fidelity simulations with experiments, we want to understand how this wave-mediated memory produces coordinated motion, transport, and collective behavior.
              </p>

              <p>
                The aim is to turn these principles into applications: fluid systems that can be controlled and programmed, where the forcing of a wave field is used to assemble particles into patterns, sort and transport droplets, and drive mixing and mass transfer across interfaces.
              </p>
            </div>

            {/* Quick Links */}
            <div className="mt-6">
              <div className="flex flex-wrap gap-4">
                {quickLinks.map((link) => {
                  const Icon = link.icon;
                  const isExternal = link.href.startsWith('http');
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      {...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary border border-primary/20 rounded-md hover:bg-primary hover:text-white hover:border-primary transition-colors duration-200"
                    >
                      <Icon className="h-4 w-4" />
                      {link.name}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Profile Photo */}
          <div className="mt-8 lg:mt-0 lg:col-span-5 xl:col-span-4">
            <div className="aspect-square max-w-[260px] mx-auto bg-muted rounded-lg flex items-center justify-center overflow-hidden">
              <img
                src="/palas-avatar.webp"
                alt="Dr. Palas Kumar Farsoiya"
                width={260}
                height={260}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Join Us Callout */}
        <div className="mt-2 bg-muted/60 border-l-4 border-brand rounded-md p-4">
          <p className="text-base font-semibold text-primary leading-snug">
            Interested in joining the group? 
          </p>

          <p className="mt-1 text-base text-foreground">
            We welcome motivated students and collaborators interested in computational fluid mechanics, interfacial flows, and fluid-structure interaction. Please schedule an appointment to discuss research opportunities and research group fit.
          </p>

          <p className="mt-2 text-sm text-muted-foreground">
            Please note that the group is currently unable to offer internship positions. We truly appreciate your interest and regret that we cannot respond individually to internship requests.
          </p>

          <a
            href={links.phdAdmissions}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-1 px-4 py-2 text-xs font-semibold text-brand-foreground bg-brand rounded-md hover:bg-primary hover:text-white transition"
          >
            IIT Roorkee PhD Admissions
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
