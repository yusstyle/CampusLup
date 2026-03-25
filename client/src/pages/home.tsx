import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  MessageSquare, Users, BookOpen, Hash, ArrowRight, CheckCircle2,
  Sparkles, ShieldCheck, Globe, GraduationCap, School, Layout, Zap,
  Heart, Bell, Lock, Star, TrendingUp, Award, Laptop, FileText,
  MessageCircle, Share2, Rss, Shield, Coffee, Clock
} from "lucide-react";
import { Link } from "wouter";

const STATS = [
  { value: "170+", label: "Nigerian Universities" },
  { value: "500K+", label: "Students & Staff" },
  { value: "10K+", label: "Study Materials" },
  { value: "50K+", label: "Daily Messages" },
];

const FEATURES = [
  {
    icon: <Hash className="w-7 h-7" />,
    title: "Smart Channels",
    description: "Auto-join your department, faculty, and university channels the moment you sign up. Discussions, announcements, and group chats all in one place.",
    bg: "bg-blue-500",
  },
  {
    icon: <Heart className="w-7 h-7" />,
    title: "Social Feed",
    description: "Instagram-style campus feed — post updates, photos, and thoughts. Like, comment, and connect with classmates across departments.",
    bg: "bg-pink-500",
  },
  {
    icon: <BookOpen className="w-7 h-7" />,
    title: "Study Materials",
    description: "Access lecture notes, past questions, textbooks, and handouts shared by lecturers and fellow students. Knowledge is power.",
    bg: "bg-emerald-500",
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: "Social Connect",
    description: "Discover people in your department who share your interests. Build your academic network and find study partners.",
    bg: "bg-violet-500",
  },
  {
    icon: <MessageCircle className="w-7 h-7" />,
    title: "Department Chat",
    description: "Real-time messaging with everyone in your department. Lecturers post announcements, students ask questions — instantly.",
    bg: "bg-amber-500",
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: "Verified Academic",
    description: "Every account is tied to a real matric number or staff ID. Verified academics only — no spam, no fake profiles.",
    bg: "bg-red-500",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Create Your Account",
    desc: "Sign up with your university email. Choose your role — student (with matric number) or staff (with staff ID).",
    icon: <GraduationCap className="w-6 h-6" />,
  },
  {
    step: "02",
    title: "Pick Your School",
    desc: "Select your university, faculty, and department. CampusLoop finds your community instantly.",
    icon: <School className="w-6 h-6" />,
  },
  {
    step: "03",
    title: "Auto-Join Groups",
    desc: "You're automatically added to your department, faculty, and university channels — no invite needed.",
    icon: <Hash className="w-6 h-6" />,
  },
  {
    step: "04",
    title: "Start Looping",
    desc: "Post on the feed, chat with classmates, access study materials, and thrive academically and socially.",
    icon: <Zap className="w-6 h-6" />,
  },
];

const UNIVERSITIES = [
  "University of Lagos", "University of Ibadan", "Ahmadu Bello University",
  "University of Nigeria, Nsukka", "Obafemi Awolowo University", "University of Benin",
  "Lagos State University", "Covenant University", "University of Abuja",
  "Federal University of Technology Akure", "University of Port Harcourt", "Bayero University Kano",
];

const TESTIMONIALS = [
  {
    name: "Chisom Okonkwo",
    role: "500L Medicine, UNIBEN",
    text: "CampusLoop changed how I study. I get past questions, connect with seniors, and never miss department announcements anymore.",
    avatar: "C",
    color: "from-pink-500 to-orange-400",
  },
  {
    name: "Abdullahi Musa",
    role: "300L Engineering, ABU",
    text: "The department channel is gold. My lecturer posts assignments right there. No more missing deadlines because I didn't see the notice board.",
    avatar: "A",
    color: "from-blue-500 to-cyan-400",
  },
  {
    name: "Dr. Adaobi Nwosu",
    role: "Lecturer, University of Lagos",
    text: "Finally a platform built for Nigerian campuses. I post handouts, make announcements, and engage with my students — all in one app.",
    avatar: "D",
    color: "from-emerald-500 to-green-400",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ── Hero ── */}
      <section className="relative pt-16 pb-16 px-4 lg:pt-28 lg:pb-28 overflow-hidden bg-gradient-to-b from-primary/8 to-background">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-16 left-8 w-56 h-56 bg-primary/10 rounded-full blur-[90px] animate-pulse" />
          <div className="absolute bottom-16 right-8 w-72 h-72 bg-primary/10 rounded-full blur-[110px] animate-pulse delay-700" />
        </div>

        <div className="container relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold mb-5">
                <Zap className="w-3.5 h-3.5 fill-current" />
                Nigeria's #1 Campus Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight mb-5 leading-[1.1]">
                Your Entire Campus<br />
                <span className="text-primary italic">In One App.</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                CampusLoop connects Nigerian students and lecturers through department channels, an Instagram-style feed, shared study materials, and social networking — all tailored to your university.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <Button size="lg" className="w-full sm:w-auto h-13 px-8 rounded-2xl text-base font-bold shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-transform" asChild>
                  <Link href="/feed">
                    Get Started Free <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-13 px-8 rounded-2xl text-base font-bold border-2 hover:bg-primary/5 transition-transform hover:scale-105 active:scale-95" asChild>
                  <Link href="/channels">Explore Channels</Link>
                </Button>
              </div>
            </div>

            {/* Mock phone UI */}
            <div className="flex-1 flex justify-center lg:justify-end animate-in fade-in zoom-in duration-700 delay-200">
              <div className="relative w-64 h-[420px] bg-card rounded-[2.5rem] border-4 border-border shadow-2xl overflow-hidden">
                <div className="bg-primary h-12 flex items-center justify-center">
                  <span className="text-white font-bold font-display text-lg">CampusLoop</span>
                </div>
                {/* Mock post */}
                <div className="p-3 space-y-3">
                  {[
                    { name: "Ngozi A.", time: "2m ago", text: "Past questions for GST 201 dropped! Check materials 📚", likes: 34 },
                    { name: "Tunde F.", time: "15m ago", text: "Anyone going to the SUG meeting today? 🙋‍♂️", likes: 12 },
                    { name: "Dr. Ahmed", time: "1h ago", text: "Assignment submission extended to Friday. No excuses! 😄", likes: 89 },
                  ].map((p, i) => (
                    <div key={i} className="bg-background rounded-xl p-2.5 shadow-sm border border-border/40">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">{p.name.charAt(0)}</div>
                        <div>
                          <p className="text-[10px] font-bold leading-none">{p.name}</p>
                          <p className="text-[9px] text-muted-foreground">{p.time}</p>
                        </div>
                      </div>
                      <p className="text-[10px] text-foreground/80 mb-1.5 leading-relaxed">{p.text}</p>
                      <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
                        <span className="flex items-center gap-0.5"><Heart className="w-3 h-3 fill-red-500 text-red-500" /> {p.likes}</span>
                        <span className="flex items-center gap-0.5"><MessageCircle className="w-3 h-3" /> 4</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Floating badges */}
              <div className="absolute top-12 right-4 lg:right-24 bg-white dark:bg-zinc-800 rounded-2xl shadow-xl px-4 py-2 flex items-center gap-2 border border-border/30 animate-bounce">
                <Bell className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold">New assignment posted!</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-10 border-y border-border/40 bg-card/60">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="text-3xl sm:text-4xl font-black text-primary">{s.value}</span>
                <span className="text-sm text-muted-foreground font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Features ── */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">Everything You Need</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight mb-4">Built for Nigerian Campuses</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every feature is designed around how Nigerian universities actually work — departments, faculties, matric numbers, and all.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <Card key={i} className="group border-none shadow-lg hover:shadow-xl transition-all duration-300 rounded-3xl bg-card hover:-translate-y-1">
                <CardContent className="p-7">
                  <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-5 text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-black mb-3 tracking-tight">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20 px-4 bg-secondary/30 border-y border-border/40">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">Simple & Fast</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Get Started in Minutes</h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">No complicated setup. Just sign up and you're in your campus community.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step, i) => (
              <div key={i} className="bg-card rounded-3xl p-6 shadow-sm border border-border/40 relative">
                <div className="text-5xl font-black text-primary/10 mb-3 leading-none">{step.step}</div>
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  {step.icon}
                </div>
                <h3 className="font-black text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ArrowRight className="w-6 h-6 text-muted-foreground/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Universities ── */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">Nationwide</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">All Nigerian Universities</h2>
            <p className="text-muted-foreground text-lg">From federal to private — if it's a Nigerian university, CampusLoop has it.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
            {UNIVERSITIES.map((uni, i) => (
              <div key={i} className="flex items-center gap-2.5 bg-card border border-border/40 rounded-xl px-4 py-3 shadow-sm">
                <School className="w-4 h-4 text-primary shrink-0" />
                <span className="text-sm font-medium truncate">{uni}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground text-sm font-medium">+ 158 more universities and polytechnics</p>
        </div>
      </section>

      {/* ── Social Section ── */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-background border-y border-border/40">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">Social Life</span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-6 leading-tight">
                Campus Social, <br /><span className="text-primary">Like Instagram.</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Share your campus moments, academic wins, and daily life. Like, comment, and connect — all within your university community.
              </p>
              <div className="space-y-5">
                {[
                  { icon: <Heart className="w-5 h-5 text-red-500" />, title: "Like & React to Posts", desc: "Engage with content from your campus community." },
                  { icon: <Share2 className="w-5 h-5 text-blue-500" />, title: "Share Updates & Photos", desc: "Post campus life, study tips, event highlights." },
                  { icon: <Rss className="w-5 h-5 text-amber-500" />, title: "Personalized Feed", desc: "See content from your department and university first." },
                  { icon: <Coffee className="w-5 h-5 text-emerald-500" />, title: "Connect & Socialize", desc: "Meet students who share your interests and goals." },
                ].map((b, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center shrink-0">{b.icon}</div>
                    <div>
                      <h4 className="font-bold mb-0.5">{b.title}</h4>
                      <p className="text-sm text-muted-foreground">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3 pt-6">
                <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=500&fit=crop" className="rounded-3xl shadow-lg border-2 border-white dark:border-zinc-800 w-full" alt="Students" />
                <img src="https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=400&h=300&fit=crop" className="rounded-3xl shadow-lg border-2 border-white dark:border-zinc-800 w-full" alt="Group" />
              </div>
              <div className="space-y-3">
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop" className="rounded-3xl shadow-lg border-2 border-white dark:border-zinc-800 w-full" alt="Collab" />
                <img src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=500&fit=crop" className="rounded-3xl shadow-lg border-2 border-white dark:border-zinc-800 w-full" alt="Discussion" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-3">What They Say</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Loved Across Campuses</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-card rounded-3xl p-6 border border-border/40 shadow-sm relative">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.color} flex items-center justify-center text-white font-bold`}>{t.avatar}</div>
                  <div>
                    <p className="font-bold text-sm leading-none">{t.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Premium ── */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <Sparkles className="w-10 h-10 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl sm:text-4xl font-display font-black mb-4">Go Premium — Unlock Everything</h2>
          <p className="text-xl opacity-80 mb-8 max-w-2xl mx-auto">
            Unlimited study materials, social feed access, and connect features for just ₦1,000/month.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 mb-10 text-left max-w-3xl mx-auto">
            {[
              { icon: <BookOpen className="w-5 h-5" />, title: "All Study Materials", desc: "Unlimited lecture notes, past questions, and handouts." },
              { icon: <Heart className="w-5 h-5" />, title: "Social Feed", desc: "Post, like, and engage with the full campus community." },
              { icon: <Users className="w-5 h-5" />, title: "Social Connect", desc: "Meet and network with students across your university." },
            ].map((p, i) => (
              <div key={i} className="bg-white/10 rounded-2xl p-4">
                <div className="mb-2 opacity-80">{p.icon}</div>
                <h4 className="font-bold mb-1">{p.title}</h4>
                <p className="text-sm opacity-70">{p.desc}</p>
              </div>
            ))}
          </div>
          <Button size="lg" variant="secondary" className="h-14 px-10 rounded-2xl text-lg font-bold hover:scale-105 transition-transform" asChild>
            <Link href="/materials">Upgrade to Premium</Link>
          </Button>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 text-center bg-background">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-4xl sm:text-5xl font-display font-black mb-6">Ready to Join the Loop?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            Thousands of students across Nigeria are already connected. Your campus community is waiting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="h-14 px-12 rounded-2xl text-lg font-bold shadow-2xl shadow-primary/30 hover:scale-105 transition-transform" asChild>
              <Link href="/feed">Enter CampusLoop</Link>
            </Button>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 text-muted-foreground font-semibold text-sm">
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Free to join</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> All Nigerian universities</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Verified academics only</span>
            <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Auto-join your department</span>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-14 px-4 bg-card border-t border-border/50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-primary text-primary-foreground p-1.5 rounded-lg font-black text-lg">CL</span>
                <span className="text-xl font-black font-display">CampusLoop</span>
              </div>
              <p className="text-muted-foreground max-w-xs leading-relaxed text-sm">
                Nigeria's unified campus platform. Bridging students, staff, and academics — one loop at a time.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="/feed" className="hover:text-primary transition-colors">Social Feed</Link></li>
                <li><Link href="/channels" className="hover:text-primary transition-colors">Channels</Link></li>
                <li><Link href="/materials" className="hover:text-primary transition-colors">Materials</Link></li>
                <li><Link href="/connect" className="hover:text-primary transition-colors">Connect</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Honor Code</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 gap-4">
            <p className="text-muted-foreground text-sm">© 2026 CampusLoop. All rights reserved.</p>
            <div className="flex gap-4 text-muted-foreground text-sm">
              <Globe className="w-4 h-4 hover:text-primary transition-colors cursor-pointer" />
              <ShieldCheck className="w-4 h-4 hover:text-primary transition-colors cursor-pointer" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
