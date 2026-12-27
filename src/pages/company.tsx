import { BigAsks, BigTop, Crew, Needs, Phases, Platforms, Projects, TalkErp } from "../company";
import { GarmentBand } from "../garments";
import { Icon } from "../icons";
import { t } from "../lang";
import { Meet } from "../meet";
import { demoLink } from "../names";
import { Apps } from "../parts";
import { InWriting } from "../promise";

/** For large companies: what we do most. */
export default function Company() {
  return (
    <>
      <BigTop title={["Odoo ERP implementation for large companies in Bangladesh", "বড় কোম্পানিতে Odoo ERP ইমপ্লিমেন্টেশন, শুরু থেকে শেষ পর্যন্ত"]} text={["For factories, groups of companies and businesses with many branches. We survey, build, bring your data over, train your people and stay for support.", "ফ্যাক্টরি, গ্রুপ অব কোম্পানিজ আর অনেক শাখার প্রতিষ্ঠানের জন্য। সার্ভে, ডেভেলপমেন্ট, পুরোনো ডেটা আনা, ট্রেনিং, তারপর সাপোর্ট। সব আমরাই করি।"]}>
        <TalkErp /><a className="btn big clear" href={demoLink("erp")} target="_blank" rel="noreferrer"><Icon name="play" size={17} weight="bold" />{t("Open the live ERP", "লাইভ ERP দেখুন")}</a>
      </BigTop>
      <Projects /><Needs /><GarmentBand /><Phases /><Platforms /><Meet kind={1} /><Apps /><Crew /><InWriting at="erp" /><BigAsks />
    </>
  );
}
