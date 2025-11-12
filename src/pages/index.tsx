import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import tradingChartBg from "@/assets/trading-chart-bg.jpg";
import goldAccent from "@/assets/gold-accent.jpg";
import {
  TrendingUp,
  Users,
  Award,
  MessageCircle,
  Signal,
  Trophy,
} from "lucide-react";

const Index = () => {
  const whatsappNumber = "+254732275205";
  const whatsappGroupLink =
    "https://chat.whatsapp.com/GeEGXz5JbzhCA1zdy2yOmm?mode=wwt";

  const handleContactJoy = () => {
    window.open(
      `https://wa.me/${whatsappNumber.replace(
        /\+/g,
        ""
      )}?text=Hi%20Joy,%20I%20want%20to%20learn%20more%20about%20your%20trading%20mentorship!`,
      "_blank"
    );
  };

  const handleJoinGroup = () => {
    window.open(whatsappGroupLink, "_blank");
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 bg-gradient-primary animate-gradient-shift bg-[length:200%_200%]" />

      {/* Trading chart background */}
      <div
        className="fixed inset-0 opacity-20"
        style={{
          backgroundImage: `url(${tradingChartBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Gold accent overlay */}
      <div
        className="fixed bottom-0 left-0 right-0 h-1/3 opacity-10 animate-float"
        style={{
          backgroundImage: `url(${goldAccent})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        {/* Hero Section */}
        <section className="text-center mb-16 md:mb-24">
          <div className="mb-8 animate-glow-pulse">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 bg-gradient-gold bg-clip-text text-transparent">
              JOY
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-gold rounded-full shadow-glow" />
          </div>

          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            Elite <span className="text-gold">Scalper</span> &{" "}
            <span className="text-secondary">Swing Trader</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Master the art of trading with the best mentor in the forex market.
            Transform your trading journey with proven strategies and daily
            winning signals.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              variant="gold"
              size="lg"
              onClick={handleContactJoy}
              className="text-lg px-8 py-6 w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5" />
              Message Joy on WhatsApp
            </Button>
            <Button
              variant="whatsapp"
              size="lg"
              onClick={handleJoinGroup}
              className="text-lg px-8 py-6 w-full sm:w-auto"
            >
              <Users className="w-5 h-5" />
              Join Free Signals Group
            </Button>
          </div>
        </section>

        {/* Features Grid */}
        <section className="grid md:grid-cols-3 gap-6 mb-16">
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-gold hover:-translate-y-1">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mb-4 shadow-glow">
                <Signal className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gold">
                4+ Free Signals Daily
              </h3>
              <p className="text-muted-foreground">
                Receive at least 4 high-accuracy trading signals every single
                day, completely free
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-gold hover:-translate-y-1">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-deep-purple flex items-center justify-center mb-4 shadow-lg">
                <Award className="w-8 h-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-secondary">
                Premium Mentorship
              </h3>
              <p className="text-muted-foreground">
                World-class trading education and personalized guidance to
                accelerate your success
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-gold hover:-translate-y-1">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-chart-green flex items-center justify-center mb-4 shadow-lg">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-chart-green">
                Proven Success
              </h3>
              <p className="text-muted-foreground">
                Join hundreds of successful traders who have transformed their
                trading with Joy
              </p>
            </div>
          </Card>
        </section>

        {/* Trading Expertise Section */}
        <section className="max-w-4xl mx-auto mb-16">
          <Card className="p-8 md:p-12 bg-card/90 backdrop-blur-md border-gold/30 shadow-glow">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Master <span className="text-gold">Two Powerful</span> Trading
                Strategies
              </h2>
              <div className="h-1 w-24 mx-auto bg-gradient-gold rounded-full" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-gold mb-2">
                      Scalping Expert
                    </h3>
                    <p className="text-muted-foreground">
                      Quick, precise trades that capitalize on small market
                      movements for consistent daily profits
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-secondary mb-2">
                      Swing Trading Pro
                    </h3>
                    <p className="text-muted-foreground">
                      Strategic position trading that captures major market
                      trends for substantial returns
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Final CTA Section */}
        <section className="text-center">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-card/95 to-card/80 backdrop-blur-lg border-gold/40 shadow-glow max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gold">
              Ready to Transform Your Trading?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of successful traders and start receiving winning
              signals today
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="gold"
                size="lg"
                onClick={handleContactJoy}
                className="text-lg px-10 py-6 w-full sm:w-auto"
              >
                <MessageCircle className="w-5 h-5" />
                Start Your Journey with Joy
              </Button>
              <Button
                variant="whatsapp"
                size="lg"
                onClick={handleJoinGroup}
                className="text-lg px-10 py-6 w-full sm:w-auto"
              >
                <Users className="w-5 h-5" />
                Get Free Signals Now
              </Button>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <footer className="mt-16 text-center text-muted-foreground text-sm">
          <p>© 2025 Joy Forex Trading. All rights reserved.</p>
          <p className="mt-2">Professional Trading Mentorship & Signals</p>
        </footer>
      </div>
    </main>
  );
};

export default Index;
