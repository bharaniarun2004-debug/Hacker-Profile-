import { motion } from "framer-motion";
import { Briefcase, Calendar, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    title: "Red Teamer",
    company: "Threatvet.com",
    period: "03/2026 - Ongoing",
    description: "Successfully conducted web application security assessments involving vulnerability discovery, validation, and reporting. Performed security testing and reconnaissance using Burp Suite, Acunetix, ReconFTW, and custom methodologies to identify and validate vulnerabilities such as Cross-Site Scripting (XSS), HTML Injection, authentication weaknesses, and access control issues. Conducted JavaScript security analysis to identify exposed application logic, security weaknesses, and potential attack vectors. Assisted in application and container security assessments, vulnerability verification, risk assessment, and preparation of professional security assessment reports. Supported security monitoring, threat detection, log analysis, and incident response activities while collaborating with security teams to validate findings and recommend remediation strategies.",
    tools: ["Acunetix", "Burp Suite", "ReconFTW", "JavaScript"]
  },
  {
    title: "Security Intern",
    company: "Skillmate.ai",
    period: "11/2025 - Ongoing",
    description: "Performed API discovery, endpoint enumeration, and security testing to identify vulnerabilities across web applications and APIs. Investigated security incidents, analyzed attack scenarios, and contributed to incident response activities and security assessment reporting. Utilized Splunk and centralized log monitoring platforms for threat analysis, security event investigation, IOC analysis, alert validation, and event correlation. Identified and responsibly reported security vulnerabilities across internal and client-facing applications while participating in advanced security assessments of modern web applications, including Next.js-based environments. Collaborated with cross-functional teams to validate findings, assess business impact, and recommend remediation measures. Led security testing activities under senior mentorship, contributing to project delivery, while also assisting junior interns with vulnerability assessment methodologies, reconnaissance techniques, and report preparation. Actively engaged with cybersecurity professionals and security communities to enhance technical expertise and industry knowledge.",
    tools: ["Splunk", "Next.js", "API Security", "Log Analysis"]
  },
  {
    title: "Penetration Testing Intern",
    company: "Cyber Nerd",
    period: "08/2025 - 09/2025",
    description: "Performed web application and network security assessments in controlled laboratory environments, conducting vulnerability assessments and exploitation exercises focused on authentication, access control, and system security weaknesses. Carried out Linux and Windows privilege escalation research, security validation activities, and threat emulation exercises to understand adversary tactics, techniques, and procedures (TTPs). Conducted OSINT investigations, attack surface analysis, subdomain enumeration, and vulnerability discovery using industry-standard security tools. Developed automated reconnaissance and security assessment scripts using Python and Bash while researching secure system configurations, defensive controls, and security monitoring methodologies. Participated in phishing awareness simulations and social engineering assessments for educational purposes and prepared detailed technical documentation, proof-of-concept demonstrations, walkthroughs, and professional VAPT reports. Strengthened practical expertise in OWASP Top 10, network security, system security, and offensive security methodologies.",
    tools: ["Linux", "Windows", "Python", "Bash", "OWASP Top 10"]
  },
  {
    title: "IoT Intern",
    company: "Internship Studio",
    period: "08/2024 - 09/2024",
    description: "Developed and deployed IoT-based solution for automation and remote monitoring.",
    tools: ["Arduino", "ESP8266", "MQTT"]
  },
  {
    title: "Ethical Hacking Internship",
    company: "Internship Studio",
    period: "06/2024 - 08/2024",
    description: "Performed web application vulnerability assessments in lab environments. Practiced identifying SQL Injection, XSS, and authentication flaws.",
    tools: ["Burp Suite", "Nmap", "Recon"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-background">
      <div className="container-custom relative z-10 w-full">

        <div className="flex flex-col xl:flex-row justify-between gap-16 items-end mb-24 border-b border-white/5 pb-16">
          <div className="xl:w-1/2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-black text-xs uppercase tracking-[0.4em] flex items-center gap-4"
            >
              <div className="w-12 h-[2px] bg-primary" />
              Operational History
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-display font-black tracking-tight text-foreground leading-[1.05]">
              Strategic <br /> <span className="text-primary italic">Milestones.</span>
            </h2>
          </div>
          <p className="xl:w-1/3 text-lg text-muted-foreground font-medium opacity-70 leading-relaxed">
            A track record of identifying vulnerabilities and architecturing secure infrastructure in active environments.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Spine - Clean & Minimal */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/5 md:-translate-x-px" />

          <div className="space-y-24">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] md:left-1/2 md:-translate-x-1/2 top-10 w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(var(--primary),0.5)] z-20" />

                {/* Content Area */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-20' : 'md:pr-20'}`}>
                  <div className="glass-card p-10 group border-white/5 hover:border-primary/20 transition-all duration-500">
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <span className="px-4 py-1.5 rounded-lg bg-secondary text-primary text-xs font-black uppercase tracking-widest border border-white/5">
                          {exp.period}
                        </span>
                        <div className="flex items-center gap-2 text-muted-foreground font-mono text-xs opacity-50">
                          <Briefcase className="w-3 h-3" />
                          EXP_{index + 1}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-2xl md:text-3xl font-display font-black text-foreground tracking-tight group-hover:text-primary transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-lg font-bold text-foreground/60 italic tracking-tight">
                          {exp.company}
                        </p>
                      </div>

                      <p className="text-lg text-muted-foreground leading-relaxed font-medium text-justify">
  		      {exp.description}
		      </p>

                      <div className="flex flex-wrap gap-2 pt-8 border-t border-white/5">
                        {exp.tools.map((tool) => (
                          <Badge
                            key={tool}
                            variant="secondary"
                            className="px-4 py-1.5 rounded-xl bg-primary/5 text-muted-foreground border-transparent hover:text-primary hover:bg-primary/10 transition-all duration-300 text-[10px] font-black uppercase tracking-widest"
                          >
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Empty Spacer for desktop staggered layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}