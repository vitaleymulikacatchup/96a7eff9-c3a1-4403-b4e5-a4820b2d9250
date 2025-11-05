"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Products", id: "products" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Webild"
          button={{
            text: "Get Started",
            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <div className="h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-6">Welcome to Webild</h1>
            <p className="text-xl text-foreground/80 mb-8">Build beautiful websites with modern components</p>
            <button className="primary-button px-8 py-4 rounded-lg text-white font-semibold">
              Get Started
            </button>
          </div>
        </div>
      </div>

      <div id="about" data-section="about">
        <div className="py-20 px-4 max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8">About Us</h2>
          <p className="text-lg text-foreground/80 text-center mb-6">
            We create modern, responsive web components that help developers build amazing websites faster.
          </p>
          <p className="text-lg text-foreground/80 text-center">
            Our mission is to provide high-quality, reusable components that make web development more efficient and enjoyable.
          </p>
        </div>
      </div>

      <div id="products" data-section="products">
        <div className="py-20 px-4 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Component Library</h3>
              <p className="text-foreground/80 mb-4">
                A comprehensive collection of modern React components for your next project.
              </p>
              <button className="secondary-button px-6 py-2 rounded-lg">Learn More</button>
            </div>
            <div className="card p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Design System</h3>
              <p className="text-foreground/80 mb-4">
                A complete design system with tokens, guidelines, and best practices.
              </p>
              <button className="secondary-button px-6 py-2 rounded-lg">Learn More</button>
            </div>
            <div className="card p-6 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Templates</h3>
              <p className="text-foreground/80 mb-4">
                Ready-to-use website templates built with our component library.
              </p>
              <button className="secondary-button px-6 py-2 rounded-lg">Learn More</button>
            </div>
          </div>
        </div>
      </div>

      <div id="pricing" data-section="pricing">
        <div className="py-20 px-4 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Pricing Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-8 rounded-lg text-center">
              <h3 className="text-2xl font-semibold mb-4">Free</h3>
              <div className="text-4xl font-bold mb-6">$0<span className="text-lg font-normal">/month</span></div>
              <ul className="text-left mb-8 space-y-2">
                <li>✓ 10 components</li>
                <li>✓ Basic templates</li>
                <li>✓ Community support</li>
              </ul>
              <button className="secondary-button w-full py-3 rounded-lg">Get Started</button>
            </div>
            <div className="card p-8 rounded-lg text-center">
              <h3 className="text-2xl font-semibold mb-4">Pro</h3>
              <div className="text-4xl font-bold mb-6">$29<span className="text-lg font-normal">/month</span></div>
              <ul className="text-left mb-8 space-y-2">
                <li>✓ 100+ components</li>
                <li>✓ Premium templates</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced features</li>
              </ul>
              <button className="primary-button w-full py-3 rounded-lg text-white">Choose Pro</button>
            </div>
          </div>
        </div>
      </div>

      <div id="metrics" data-section="metrics">
        <div className="py-20 px-4 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-foreground/80">Downloads</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-foreground/80">Components</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1,200+</div>
              <div className="text-foreground/80">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-foreground/80">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <div id="testimonials" data-section="testimonials">
        <div className="py-20 px-4 max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-6 rounded-lg">
              <div className="mb-4">
                <div className="flex text-yellow-500 mb-2">
                  ★★★★★
                </div>
                <p className="text-foreground/80 italic">
                  "Webild components have transformed how we build websites. The quality and ease of use are exceptional."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-accent rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold">Sarah Johnson</div>
                  <div className="text-sm text-foreground/60">Frontend Developer</div>
                </div>
              </div>
            </div>
            <div className="card p-6 rounded-lg">
              <div className="mb-4">
                <div className="flex text-yellow-500 mb-2">
                  ★★★★★
                </div>
                <p className="text-foreground/80 italic">
                  "The design system is incredibly well thought out. It has saved us countless hours in development."
                </p>
              </div>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-accent rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold">Mike Chen</div>
                  <div className="text-sm text-foreground/60">Design Lead</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="social-proof" data-section="social-proof">
        <div className="py-20 px-4 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">Trusted by Leading Companies</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-2xl font-bold">TechCorp</div>
            <div className="text-2xl font-bold">InnovateLab</div>
            <div className="text-2xl font-bold">StartupHub</div>
            <div className="text-2xl font-bold">DesignStudio</div>
            <div className="text-2xl font-bold">WebAgency</div>
          </div>
        </div>
      </div>

      <div id="faq" data-section="faq">
        <div className="py-20 px-4 max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">How do I get started with Webild components?</h3>
              <p className="text-foreground/80">
                Simply install our package via npm and start using our components in your React project. Full documentation is available.
              </p>
            </div>
            <div className="card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Are the components responsive?</h3>
              <p className="text-foreground/80">
                Yes, all our components are built with responsive design in mind and work seamlessly across all device sizes.
              </p>
            </div>
            <div className="card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Can I customize the components?</h3>
              <p className="text-foreground/80">
                Absolutely! Our components are highly customizable with CSS variables and props to match your brand.
              </p>
            </div>
            <div className="card p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Do you offer support?</h3>
              <p className="text-foreground/80">
                We provide community support for free users and priority support for Pro subscribers.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="contact" data-section="contact">
        <div className="py-20 px-4 max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8">Get in Touch</h2>
          <p className="text-lg text-foreground/80 text-center mb-12">
            Have questions or want to learn more? We'd love to hear from you.
          </p>
          <div className="card p-8 rounded-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input type="text" className="w-full p-3 border border-card rounded-lg bg-background" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input type="email" className="w-full p-3 border border-card rounded-lg bg-background" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea rows={4} className="w-full p-3 border border-card rounded-lg bg-background"></textarea>
              </div>
              <button type="submit" className="primary-button w-full py-3 rounded-lg text-white font-semibold">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      <div id="footer" data-section="footer">
        <div className="py-12 px-4 border-t border-card">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="text-2xl font-bold mb-4">Webild</div>
                <p className="text-foreground/80">
                  Building the future of web development with modern, reusable components.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li><a href="#" className="hover:text-foreground">Components</a></li>
                  <li><a href="#" className="hover:text-foreground">Templates</a></li>
                  <li><a href="#" className="hover:text-foreground">Design System</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                  <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                  <li><a href="#" className="hover:text-foreground">Contact</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li><a href="#" className="hover:text-foreground">About</a></li>
                  <li><a href="#" className="hover:text-foreground">Blog</a></li>
                  <li><a href="#" className="hover:text-foreground">Careers</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-card pt-8 text-center text-foreground/60">
              <p>© 2024 Webild. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}