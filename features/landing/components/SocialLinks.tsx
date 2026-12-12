const profiles = [
  ["LinkedIn", "https://www.linkedin.com/company/it-techfusion-solutions"],
  ["Facebook", "https://www.facebook.com/profile.php?id=100079043664442"],
  ["Instagram", "https://www.instagram.com/it_techfusionsolutions/"],
  ["YouTube", "https://www.youtube.com/@IT_Techfusionsolutions/"],
  ["Pinterest", "https://www.pinterest.com/it_techfusionsolutions/"],
  ["TikTok", "https://www.tiktok.com/@it_techfusionsolutions"],
] as const;

export function SocialLinks() {
  return (
    <ul className="social-links" aria-label="IT TechFusion on social media">
      {profiles.map(([name, href]) => (
        <li key={name}>
          <a href={href}>{name}</a>
        </li>
      ))}
    </ul>
  );
}
