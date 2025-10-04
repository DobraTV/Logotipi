import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { 
  Phone, 
  Mail, 
  MessageCircle, 
  Clock, 
  Headphones, 
  Wifi, 
  Monitor, 
  Smartphone, 
  Router, 
  Settings, 
  Play,
  Download,
  Shield,
  HelpCircle,
  ExternalLink
} from 'lucide-react';

const Support = () => {
  const [activeCategory, setActiveCategory] = useState('getting-started');

  const supportCategories = [
    { id: 'getting-started', name: 'Getting Started', icon: Play },
    { id: 'technical', name: 'Technical Setup', icon: Settings },
    { id: 'troubleshooting', name: 'Troubleshooting', icon: HelpCircle },
    { id: 'billing', name: 'Billing & Account', icon: Shield },
    { id: 'devices', name: 'Device Support', icon: Monitor }
  ];

  const faqs = {
    'getting-started': [
      {
        question: 'How do I start watching mPWR Media TV?',
        answer: `Follow these simple steps to get started:
        
1. **Subscribe to a Package**: Choose from Basic (€4.99), Premium (€9.99), or Ultimate (€19.99) packages
2. **Download the App**: Get our app on your device or use our web player
3. **Login**: Use the credentials sent to your email after subscription
4. **Start Watching**: Browse channels and enjoy HD streaming!

For TV Box users, we'll send detailed setup instructions with your device.`
      },
      {
        question: 'What devices are supported?',
        answer: `mPWR Media TV works on all major devices:

**Streaming Devices:**
- Android TV Box (€29.99) - 4K Ultra HD support
- MAG TV Box (€79.99) - Professional IPTV experience
- Android Phone Device (€99.99) - Mobile streaming

**Apps Available:**
- Smart TVs (Samsung, LG, Sony)
- Mobile phones (iOS/Android)
- Tablets and computers
- Web browsers (Chrome, Firefox, Safari)

**Requirements:**
- Minimum 10 Mbps internet for HD streaming
- 25 Mbps for 4K content (Ultimate package)`
      },
      {
        question: 'Can I watch on multiple devices?',
        answer: `Yes! Multi-device streaming is included:

**Basic Package**: 1 simultaneous stream
**Premium Package**: 2 simultaneous streams
**Ultimate Package**: 4 simultaneous streams

You can install the app on unlimited devices, but streaming is limited based on your package. Family members can have separate profiles with personalized recommendations.`
      }
    ],
    'technical': [
      {
        question: 'Internet Speed Requirements',
        answer: `For optimal streaming experience:

**Minimum Requirements:**
- SD Quality: 3 Mbps
- HD Quality: 10 Mbps
- 4K Quality: 25 Mbps (Ultimate package only)

**Recommended Setup:**
- Wired connection for TV boxes (more stable than WiFi)
- Router with 5GHz WiFi support
- Quality of Service (QoS) enabled for streaming priority

**Network Optimization:**
- Position router centrally in your home
- Use WiFi 5 (802.11ac) or newer
- Minimize interference from other electronics`
      },
      {
        question: 'TV Box Setup Instructions',
        answer: `**Android TV Box Setup:**

1. **Connection**: Connect HDMI cable to your TV and power adapter
2. **Network**: Connect Ethernet cable or setup WiFi in settings
3. **mPWR App**: Download from Google Play Store or use pre-installed app
4. **Login**: Enter your mPWR Media TV credentials
5. **Activation**: Device will automatically activate with your account

**MAG TV Box Setup:**

1. **Connection**: Connect HDMI and Ethernet cables
2. **Settings**: Go to Settings → Servers → Portals
3. **Portal URL**: Enter: http://portal.mpwrmedia.tv
4. **MAC Address**: Note down your device MAC address
5. **Activation**: Contact support with MAC address for activation

**Troubleshooting**: If you encounter issues, restart the device and check internet connection.`
      },
      {
        question: 'App Installation Guide',
        answer: `**Smart TV Installation:**

**Samsung Smart TV:**
- Open Samsung App Store
- Search "mPWR Media TV"
- Install and launch app
- Login with your credentials

**LG Smart TV:**
- Open LG Content Store
- Search "mPWR Media TV"
- Install and sign in

**Mobile Devices:**
- iOS: Download from App Store
- Android: Download from Google Play Store
- Login using your account details

**Web Browser:**
- Visit: watch.mpwrmedia.tv
- Login with your credentials
- Supported browsers: Chrome, Firefox, Safari, Edge`
      }
    ],
    'troubleshooting': [
      {
        question: 'Video buffering or poor quality',
        answer: `**Common Solutions:**

1. **Check Internet Speed**: Test at speedtest.net (need 10+ Mbps for HD)
2. **Restart Device**: Power off for 30 seconds, then restart
3. **Clear App Cache**: Go to device settings → Apps → mPWR Media TV → Clear Cache
4. **Change Quality**: In app settings, manually select lower quality if needed
5. **Wired Connection**: Use Ethernet instead of WiFi for TV boxes

**Advanced Troubleshooting:**
- Reset network settings on device
- Update app to latest version
- Check for router firmware updates
- Contact ISP if speed is consistently low`
      },
      {
        question: 'Login or activation issues',
        answer: `**Step-by-Step Resolution:**

1. **Verify Credentials**: Double-check email and password
2. **Reset Password**: Use "Forgot Password" on login screen
3. **Check Subscription**: Ensure your payment is up to date
4. **Device Limit**: You might have reached simultaneous stream limit
5. **Contact Support**: Call +34 604 139 083 for immediate assistance

**For TV Boxes:**
- MAG Box: Provide MAC address to support for manual activation
- Android Box: Uninstall and reinstall the app if needed

**Account Issues:**
- Expired subscription: Renew through our website
- Multiple accounts: Ensure you're using correct email address`
      },
      {
        question: 'Channels not loading or missing',
        answer: `**Immediate Fixes:**

1. **Refresh Channel List**: Go to Settings → Refresh Channels
2. **Restart App**: Close completely and reopen
3. **Check Package**: Verify channels are included in your package
4. **Update App**: Install latest version from app store
5. **Server Status**: Check our status page at status.mpwrmedia.tv

**Package Channel Access:**
- Basic: 8 essential channels
- Premium: 12 channels including sports & movies
- Ultimate: 62 channels with premium content

**Regional Restrictions**: Some channels may have geographic limitations.`
      }
    ],
    'billing': [
      {
        question: 'Payment methods and billing',
        answer: `**Accepted Payment Methods:**
- Credit/Debit Cards (Visa, Mastercard, American Express)
- PayPal
- Stripe secure checkout
- Bank transfers (Santander - coming soon)

**Billing Cycle:**
- Monthly subscriptions renew automatically
- Billing date: Same date each month as your initial subscription
- Invoices sent via email within 24 hours

**Pricing:**
- Basic Package: €4.99/month
- Premium Package: €9.99/month  
- Ultimate Package: €19.99/month

**Failed Payments**: Account suspended after 7 days, reactivated immediately upon successful payment.`
      },
      {
        question: 'Subscription management',
        answer: `**Managing Your Subscription:**

**Upgrade/Downgrade:**
- Login to your account at mpwrmedia.tv
- Go to "My Subscription" 
- Select new package
- Changes take effect immediately, billing prorated

**Cancellation:**
- No cancellation fees
- Service continues until end of billing period  
- Cancel anytime through your account or contact support
- Data and recordings preserved for 30 days

**Pause Subscription:**
- Available for up to 3 months
- Contact support to arrange vacation holds
- Account reactivated with same settings`
      }
    ],
    'devices': [
      {
        question: 'Device compatibility and limits',
        answer: `**Supported Devices:**

**Primary Devices:**
- Android TV Box (€29.99) - Our recommended solution
- MAG TV Box (€79.99) - Professional IPTV experience  
- Android Phone Device (€99.99) - Mobile streaming

**Secondary Devices:**
- Smart TVs (Samsung 2018+, LG 2019+, Sony Android TV)
- Mobile phones (iOS 12+, Android 8+)
- Tablets (iPad, Android tablets)
- Computers (Windows 10+, macOS 10.15+)

**Streaming Limits:**
- Basic: 1 device simultaneously
- Premium: 2 devices simultaneously  
- Ultimate: 4 devices simultaneously

**Device Registration**: Unlimited device registration, streaming limited by package.`
      },
      {
        question: 'Remote control and navigation',
        answer: `**TV Box Remote Controls:**

**Android TV Box:**
- Voice remote included
- Google Assistant support
- Navigation: D-pad and OK button
- Menu button for app settings
- Home button returns to main screen

**MAG TV Box:**
- Traditional remote control
- Navigation using arrow keys
- Settings accessible via Menu button
- Power button for standby mode

**Mobile App Controls:**
- Touch navigation
- Swipe gestures for channel switching
- Volume control through device buttons
- Chromecast support for casting to TV

**Troubleshooting Remote Issues:**
- Replace batteries
- Re-pair Bluetooth remote (Android TV)
- Use mobile app as backup remote`
      }
    ]
  };

  const contactMethods = [
    {
      title: "24/7 Phone Support",
      description: "Speak directly with our technical experts",
      icon: Phone,
      contact: "+34 604 139 083",
      availability: "Available 24 hours a day, 7 days a week",
      action: "tel:+34604139083"
    },
    {
      title: "Email Support",
      description: "Send us detailed questions and get comprehensive answers",
      icon: Mail,
      contact: "support@mpwrmedia.tv",
      availability: "Response within 2 hours",
      action: "mailto:support@mpwrmedia.tv"
    },
    {
      title: "Live Chat",
      description: "Instant chat support for quick questions",
      icon: MessageCircle,
      contact: "Available on website",
      availability: "24/7 instant response",
      action: "#chat"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-red-100 to-orange-100 text-red-700 text-sm font-medium mb-8">
            <Headphones className="w-4 h-4 mr-2" />
            24/7 Support Available
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            How can we help you?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get technical support, setup assistance, and answers to all your mPWR Media TV questions
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Get Immediate Support
            </h2>
            <p className="text-gray-600">
              Our technical experts are available 24/7 to help you
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => {
              const Icon = method.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-red-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-red-600" />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-900">
                      {method.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">
                      {method.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="text-center space-y-4">
                    <div className="space-y-2">
                      <div className="font-semibold text-gray-900">
                        {method.contact}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        {method.availability}
                      </Badge>
                    </div>
                    
                    <Button 
                      asChild
                      className="w-full bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-700 hover:to-orange-600 text-white"
                    >
                      <a href={method.action}>
                        Contact Now
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Support Guide */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Technical Support Guide
            </h2>
            <p className="text-gray-600">
              Comprehensive setup instructions and troubleshooting guides
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Category Navigation */}
            <div className="lg:col-span-1">
              <div className="space-y-2">
                {supportCategories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                        activeCategory === category.id
                          ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg'
                          : 'bg-white text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            {/* FAQ Content */}
            <div className="lg:col-span-3">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900">
                    {supportCategories.find(cat => cat.id === activeCategory)?.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="space-y-4">
                    {faqs[activeCategory]?.map((faq, index) => (
                      <AccordionItem key={index} value={`item-${index}`} className="border border-gray-200 rounded-lg px-4">
                        <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-red-600">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-700 leading-relaxed whitespace-pre-line">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Need Immediate Technical Assistance?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Our technical experts are standing by 24/7 to help resolve any streaming issues
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Phone className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Call Now</h3>
                <p className="text-lg font-semibold">+34 604 139 083</p>
                <p className="text-sm opacity-80 mt-2">Available 24 hours</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <Mail className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Email Support</h3>
                <p className="text-lg font-semibold">support@mpwrmedia.tv</p>
                <p className="text-sm opacity-80 mt-2">Response within 2 hours</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-8">
            <Badge className="bg-white/20 text-white text-sm px-4 py-2">
              <Shield className="w-4 h-4 mr-2" />
              Guaranteed technical resolution or full refund
            </Badge>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Support;