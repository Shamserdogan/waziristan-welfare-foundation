import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  keywords?: string;
}

const PAGE_METADATA: Record<string, { title: string; description: string; keywords?: string }> = {
  home: {
    title: "Waziristan Welfare Foundation — Dedicated Tribal Area Relief & Operations",
    description: "Official website of Waziristan Welfare Foundation (WWF). Saving lives in North & South Waziristan through 24/7 free emergency 4x4 ambulance rescues, high-yield olive crop agriculture, and BS university scholarship funding.",
    keywords: "Waziristan Welfare Foundation, WWF, Waziristan NGO, Free Ambulance Waziristan, Olive Farming Waziristan, Dr Shamser, Malik Khan"
  },
  about: {
    title: "About Us — Waziristan Welfare Foundation | Leadership & Mission",
    description: "Learn about Waziristan Welfare Foundation's history, transparent financial governance, medical leadership by Dr. Shamser, and tribal elders council in North and South Waziristan.",
    keywords: "WWF NGO history, Dr Shamser Waziristan, Tribal Welfare Board, Waziristan Charity, Non Profit KP"
  },
  services: {
    title: "Relief Services & Program Operations — Waziristan Welfare Foundation",
    description: "Comprehensive humanitarian relief across healthcare, agriculture, higher education, emergency rescue, and clean water development in tribal border districts.",
    keywords: "Medical Relief Waziristan, Olive Agriculture, Tribal Scholarships, Waziristan Services"
  },
  'ambulance-services': {
    title: "24/7 Mountain 4x4 Emergency Ambulance Network — Waziristan Welfare Foundation",
    description: "Operating specialized high-altitude 4x4 medical rescue ambulances across Sararogha, Shawal Valley, and Makeen to transport critical patients to regional hospitals.",
    keywords: "Waziristan Ambulance Hotline, Mountain Patient Transport, Emergency Rescue Waziristan"
  },
  'ambulance-sararogha': {
    title: "Sararogha 4x4 Mountain Ambulance Unit — Waziristan Welfare Foundation",
    description: "24/7 emergency medical rescue coverage for Sararogha district and surrounding mountain passes in South Waziristan.",
    keywords: "Sararogha Ambulance, Emergency Relief Sararogha, South Waziristan Rescue"
  },
  'ambulance-shawal': {
    title: "Shawal Valley High-Altitude 4x4 Ambulance Unit — Waziristan Welfare Foundation",
    description: "Rugged high-altitude emergency mountain patient transport serving Shawal Valley remote forest communities.",
    keywords: "Shawal Valley Ambulance, High Altitude Medical Rescue, Shawal Relief"
  },
  'ambulance-makeen': {
    title: "Makeen Rapid Response 4x4 Ambulance Unit — Waziristan Welfare Foundation",
    description: "Dedicated 4x4 patient rescue unit serving Makeen bazaar, upper hills, and surrounding tribal villages.",
    keywords: "Makeen Ambulance, Rapid Response Waziristan, Makeen Medical Transport"
  },
  donate: {
    title: "Donate & Support Tribal Relief — Waziristan Welfare Foundation",
    description: "100% transparent donation channels supporting emergency ambulance fuel, olive tree saplings, and student university scholarships in Waziristan.",
    keywords: "Donate Waziristan, Zakat NGO Waziristan, Charity Ambulance Fuel, Fund Education Waziristan"
  },
  gallery: {
    title: "Field Operations Gallery & Media — Waziristan Welfare Foundation",
    description: "Photo and video documentation of our 4x4 mountain ambulance operations, olive orchards, school construction, and community aid distribution.",
    keywords: "Waziristan Photos, NGO Field Operations, Relief Media Gallery, WWF Photos"
  },
  contact: {
    title: "Contact Us & Emergency Help Desk — Waziristan Welfare Foundation",
    description: "Reach our 24/7 emergency ambulance dispatch hotline, volunteer recruitment team, or administrative headquarters in Miranshah and Sararogha.",
    keywords: "Contact WWF Waziristan, Emergency Hotline Miranshah, Volunteer Waziristan"
  },
  campaigns: {
    title: "Active Relief Campaigns & Urgent Appeals — Waziristan Welfare Foundation",
    description: "Current high-priority humanitarian campaigns including Winter Emergency Fuel, Olive Orchard Expansion, and BS University Merit Scholarships.",
    keywords: "Urgent Appeals Waziristan, Relief Campaigns, NGO Projects Waziristan"
  },
  impact: {
    title: "Impact & Transparency Audit Reports — Waziristan Welfare Foundation",
    description: "Verified field audit data, total lives saved, trees planted, scholarship recipients, and itemized financial breakdown reports.",
    keywords: "NGO Transparency Report, Waziristan Relief Stats, Verified Field Audit"
  },
  community: {
    title: "Community Stories & Tribal Voices — Waziristan Welfare Foundation",
    description: "First-hand accounts from mountain patients, student scholars, and local farmers whose lives were transformed through community welfare.",
    keywords: "Waziristan Community Stories, Beneficiary Testimonials, Tribal Voices"
  },
  'projects-walnut-plantation': {
    title: "High-Altitude Walnut Orchard Development — Waziristan Welfare Foundation",
    description: "Sustainable agricultural campaign planting 12,000 grafting walnut trees across high-altitude mountain valleys to build long-term farmer income.",
    keywords: "Walnut Farming Waziristan, High Altitude Agronomy, Farmers Sustainable Income"
  }
};

export const SEO: React.FC<{ currentPage: string; currentParams?: any }> = ({ currentPage, currentParams }) => {
  useEffect(() => {
    let key = currentPage;
    if (currentPage === 'ambulance-detail' && currentParams?.id) {
      key = `ambulance-${currentParams.id}`;
    }

    const meta = PAGE_METADATA[key] || {
      title: "Waziristan Welfare Foundation — Dedicated Tribal Area Relief",
      description: "Official website of Waziristan Welfare Foundation (WWF). Saving lives and supporting livelihoods across North & South Waziristan."
    };

    // Update document title
    document.title = meta.title;

    // Helper to set or create meta tag
    const setMetaTag = (selector: string, attrName: string, attrVal: string, contentVal: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute('content', contentVal);
    };

    // Update Meta Description
    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);

    // Update Keywords if present
    if (meta.keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', meta.keywords);
    }

    // Update OG Tags
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    
    // Update Twitter Tags
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    // Update Canonical URL
    const canonicalUrl = `https://waziristanwelfare.org/${currentPage === 'home' ? '' : `#${currentPage}`}`;
    let canonicalElement = document.querySelector('link[rel="canonical"]');
    if (canonicalElement) {
      canonicalElement.setAttribute('href', canonicalUrl);
    }

    // Inject Page JSON-LD Breadcrumb Schema
    let breadcrumbSchema = document.getElementById('json-ld-breadcrumb');
    if (!breadcrumbSchema) {
      breadcrumbSchema = document.createElement('script');
      breadcrumbSchema.id = 'json-ld-breadcrumb';
      breadcrumbSchema.setAttribute('type', 'application/ld+json');
      document.head.appendChild(breadcrumbSchema);
    }

    breadcrumbSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://waziristanwelfare.org"
        },
        ...(currentPage !== 'home' ? [{
          "@type": "ListItem",
          "position": 2,
          "name": meta.title.split('—')[0].trim(),
          "item": canonicalUrl
        }] : [])
      ]
    });

  }, [currentPage, currentParams]);

  return null;
};

export default SEO;
