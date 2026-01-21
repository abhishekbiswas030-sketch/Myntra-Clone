const footerLinks = {
  online: [
    { title: "ONLINE SHOPPING", links: ["Men", "Women", "Kids", "Home & Living", "Beauty", "Gift Cards"] },
    { title: "CUSTOMER POLICIES", links: ["Contact Us", "FAQ", "T&C", "Terms Of Use", "Track Orders", "Shipping", "Cancellation", "Returns", "Privacy Policy"] },
  ],
  useful: [
    { title: "USEFUL LINKS", links: ["Blog", "Careers", "Site Map", "Corporate Information", "Whitehat"] },
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-secondary mt-12">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {footerLinks.online.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-foreground text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {footerLinks.useful.map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-foreground text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-muted-foreground text-sm hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
          {/* App Download Section */}
          <div>
            <h4 className="font-bold text-foreground text-sm mb-4">EXPERIENCE MYNTRA APP</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="inline-block">
                <div className="bg-foreground text-background px-4 py-2 rounded text-xs flex items-center gap-2">
                  <span>📱</span>
                  <div>
                    <div className="text-[10px] opacity-80">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </div>
              </a>
              <a href="#" className="inline-block">
                <div className="bg-foreground text-background px-4 py-2 rounded text-xs flex items-center gap-2">
                  <span>▶️</span>
                  <div>
                    <div className="text-[10px] opacity-80">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </div>
              </a>
            </div>
            
            <h4 className="font-bold text-foreground text-sm mt-6 mb-3">KEEP IN TOUCH</h4>
            <div className="flex gap-3">
              {["📘", "🐦", "📸", "📺"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 bg-muted rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <div className="text-left">
                <p className="font-bold text-sm">100% ORIGINAL</p>
                <p className="text-xs text-muted-foreground">guarantee for all products</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">↩️</span>
              <div className="text-left">
                <p className="font-bold text-sm">RETURN WITHIN 14 DAYS</p>
                <p className="text-xs text-muted-foreground">of receiving your order</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 pt-8 border-t border-border">
          <p className="text-muted-foreground text-sm">
            © 2024 www.myntra.com. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
