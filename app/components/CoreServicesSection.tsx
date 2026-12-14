"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Bot, Network, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Users,
    titleKey: "coreServices.permanentStaff.title",
    descKey: "coreServices.permanentStaff.description",
    link: "/permanent-talent",
    external: false,
  },
  {
    icon: Bot,
    titleKey: "coreServices.freelanceTalent.title",
    descKey: "coreServices.freelanceTalent.description",
    link: "https://cadencia.es",
    external: true,
  },
  {
    icon: Network,
    titleKey: "coreServices.maServices.title",
    descKey: "coreServices.maServices.description",
    link: "https://acquisition.boticpartners.com/",
    external: false,
  },
];

export default function CoreServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="core-services" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center max-w-4xl mx-auto mb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900">
            {t("coreServices.sectionTitle")}
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div key={index} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.12 }}>
              <Card className="group flex h-full flex-col bg-white text-gray-900 border-gray-200/80 min-h-[320px] rounded-3xl shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-boticPurple/40">
                <CardHeader className="pb-4 pt-8 px-8">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-boticPurple/10 text-boticPurple transition group-hover:bg-boticPurple group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl tracking-tight">{t(service.titleKey)}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 px-8">
                  <CardDescription className="text-[15px] leading-relaxed text-gray-600">{t(service.descKey)}</CardDescription>
                </CardContent>
                <div className="p-8 pt-4">
                  <Link
                    href={service.link}
                    target={service.external ? "_blank" : undefined}
                    rel={service.external ? "noopener noreferrer" : undefined}
                    passHref
                  >
                    <Button variant="outline" className="w-full bg-transparent rounded-full group-hover:border-boticPurple group-hover:text-boticPurple">
                      {t("coreServices.learnMore")} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
