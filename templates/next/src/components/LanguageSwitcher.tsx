"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { Select } from "@lvetechs/ui-lib";
import "@lvetechs/ui-lib/style.css";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const languages = [
    { value: "en", label: "English" },
    { value: "zh", label: "中文" },
  ];

  const currentLang = languages.find((l) => l.value === locale) || languages[0];

  const handleChange = (value: string | number) => {
    const newPathname = pathname.replace(`/${locale}`, `/${value}`);
    router.push(newPathname);
  };

  return (
    <Select
      value={currentLang.value}
      options={languages}
      onChange={handleChange}
      className="w-28"
    />
  );
}
