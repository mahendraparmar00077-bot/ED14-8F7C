import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Globe, Info, LifeBuoy, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const socialLinks = [
    { icon: Linkedin, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Globe, href: "#" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center gap-4 border-b bg-background p-4 sticky top-0 z-10">
        <Link href="/profile" passHref>
          <Button variant="ghost" size="icon">
            <ArrowLeft />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">About us</h1>
      </header>

      <main className="flex-1 p-4">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
                <div className="p-3 bg-muted rounded-md">
                    <Info className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">TradePlus</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              TradePlus is a leading platform for seamless and secure trading. Our mission is to empower individuals to take control of their financial future by providing intuitive tools and expert insights.
            </p>
            <Separator className="my-6" />
            <div>
              <h3 className="text-lg font-semibold mb-4">Our Socials</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <Link href={social.href} key={index}>
                    <Button variant="outline" size="icon">
                      <social.icon className="h-5 w-5" />
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
            <Separator className="my-6" />
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <div className="flex items-center gap-4 text-muted-foreground">
                <LifeBuoy className="h-6 w-6 text-primary" />
                <div>
                    <p className="font-semibold text-foreground">Contact us</p>
                    <p>support@tradeplus.com</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
