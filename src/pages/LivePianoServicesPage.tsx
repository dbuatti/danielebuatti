"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Play, Music, Star } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious, 
  type CarouselApi 
} from "@/components/ui/carousel";
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import DynamicImage from "@/components/DynamicImage";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useRouteMeta } from "@/hooks/use-page-meta";
import { Link } from "react-router-dom";
import { ClipCard, type EventClip } from "@/components/media/ClipCard";

const formSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().optional(),
  suburb: z.string().optional(),
  eventDescription: z.string().min(10, { message: "Please describe your event (at least 10 characters)." }).max(500, { message: "Description too long." }),
  pianoType: z.string().min(1, { message: "Please select an instrument option." }),
});

type GalleryItem = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  /** Shown whole on a blurred backdrop, instead of cropped to the wide frame. */
  portrait?: boolean;
};

const clips: EventClip[] = [
  { src: "/media/clip-wedding-vocals.mp4", poster: "/media/clip-wedding-vocals-poster.jpg", title: "Piano and vocals, wedding reception", focus: "object-top" },
  { src: "/media/clip-gala-dinner.mp4", poster: "/media/clip-gala-dinner-poster.jpg", title: "Gatsby gala dinner, solo grand piano" },
  { src: "/media/clip-event-launch.mp4", poster: "/media/clip-event-launch-poster.jpg", title: "Event launch, black-tie jazz piano" },
];

const recentEvents = [
  { name: "NGV Gala 2025", role: "Piano bar, piano and vocals" },
  { name: "Monash Children's Hospital Shine Gala 2026", role: "Musical director, pianist and vocalist" },
  { name: "The Royce Hotel", role: "Jazz evening, piano and vocals" },
];

const LivePianoServicesPage: React.FC = () => {
  useRouteMeta("/live-piano-services");

  const [loading, setLoading] = useState(false);
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const galleryItems: GalleryItem[] = [
    { type: "image", src: "/media/grand-piano-suit.jpg", alt: "Daniele in a dark suit and tie, smiling at a grand piano" },
    { type: "image", src: "/blacktie.avif", alt: "Daniele playing a grand piano at a gala dinner" },
    { type: "image", src: "/media/black-tie-event-launch.jpg", alt: "Daniele in black tie at a grand piano, city skyline behind", portrait: true },
    { type: "image", src: "/media/piano-bar-suit.jpg", alt: "Daniele in a suit and tie playing piano in a warmly lit bar" },
    { type: "image", src: "/blacktie4.avif", alt: "Daniele playing a white grand piano in a bright event space" },
    { type: "video", src: "/IMG_5103.mp4", poster: "/IMG_5103-poster.jpg", alt: "Daniele playing with a violinist and cellist" },
    { type: "image", src: "/blackgoldquoteimage1.jpg", alt: "Daniele singing at the piano under red stage light" },
    { type: "image", src: "/blackgoldquoteimage2.jpg", alt: "Daniele singing at a grand piano on stage" },
    { type: "image", src: "/3Degrees_Xmas_109.JPG", alt: "Daniele playing piano for a guest singer at a party", portrait: true },
  ];

  // Aspect ratios match the source photos so the row lines up at equal heights.
  const tommyEventPhotos = [
    { src: "/splendide-singalong.jpg", aspect: 4 / 3, alt: "Guests singing along around the piano as Daniele plays" },
    { src: "/splendide-cabaret-piano.jpg", aspect: 3 / 4, alt: "Daniele singing at the piano beside a lit-up cabaret sign" },
    { src: "/splendide-laughing.jpg", aspect: 3 / 2, alt: "Daniele laughing at the piano while a guest sings" },
  ];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '', lastName: '', email: '', phone: '', suburb: '', eventDescription: '', pianoType: '',
    },
  });

  useEffect(() => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
    api.on("select", () => setSelectedIndex(api.selectedScrollSnap()));
  }, [api]);

  const currentItem = galleryItems[selectedIndex];

  const handleContactSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    const loadingToastId = toast.loading("Sending your enquiry...");
    
    const messageBody = `
      Event Description: ${values.eventDescription}
      Piano Type: ${values.pianoType}
      Phone: ${values.phone || 'Not provided'}
      Suburb: ${values.suburb || 'Not provided'}
    `;

    try {
      const { error } = await supabase.functions.invoke('submit-contact-message', {
        body: {
          name: `${values.firstName} ${values.lastName}`,
          email: values.email,
          message: messageBody,
        },
      });

      if (error) throw error;
      
      toast.success('Thank you! Daniele will contact you shortly.', { id: loadingToastId });
      form.reset();
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong. Please try again.', { id: loadingToastId });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-no-reveal className="bg-black text-white overflow-x-hidden selection:bg-yellow-500/30 selection:text-yellow-200">

      {/* Hero Section */}
      <header className="relative w-full h-[calc(100svh-72px)] min-h-[560px] flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline poster="/gatsby-gala-hero-poster.jpg" className="absolute inset-0 w-full h-full object-cover brightness-75">
          <source src="/gatsby-gala-hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, ease: "easeOut" }} className="relative z-10 text-center px-6">
          <DynamicImage 
            src="/gold-36.png" 
            alt="Daniele Buatti Logo" 
            className="h-24 md:h-32 mx-auto mb-6 drop-shadow-2xl" 
            width={128} 
            height={128} 
            href="/" 
          />
          <h1 className="text-5xl md:text-7xl font-light tracking-widest uppercase font-montserrat text-white">
            DANIELE BUATTI
          </h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
            className="origin-center mx-auto my-6 h-[2px] w-32 md:w-48 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent shadow-[0_0_20px_rgba(234,179,8,0.45)]"
          />

          <p className="text-2xl md:text-4xl font-libre-baskerville italic text-white">
            Pianist & Vocalist
          </p>
          <p className="text-lg md:text-xl mt-4 text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Live piano and vocals for corporate events, galas, <br className="hidden md:block" /> weddings and private parties.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button asChild className="h-12 rounded-full bg-yellow-500 px-8 font-semibold text-black shadow-lg shadow-yellow-500/20 hover:bg-yellow-400">
            <a href="#enquire">Enquire now</a>
          </Button>
          <Button asChild variant="outline" className="h-12 rounded-full border-white/40 bg-black/30 px-8 font-semibold text-white hover:bg-white/10 hover:text-white">
            <a href="#listen">Hear it live</a>
          </Button>
          </div>
        </motion.div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-[pulse_3s_ease-in-out_infinite]">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-3 animate-pulse" />
          </div>
        </div>
      </header>

      {/* Clips with sound */}
      <section id="listen" className="scroll-mt-20 px-4 pb-16 pt-20 md:pt-28 max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-6xl font-libre-baskerville text-white mb-6">Hear It Live</h2>
          <div className="w-20 h-[2px] bg-yellow-500/40 mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Filmed at real events. Turn your sound on.
          </p>
        </div>
        {/* On phones the singing clip is full width, with the other two side by side. */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6">
          {clips.map((clip, i) => (
            <ClipCard
              key={clip.src}
              clip={clip}
              className={cn(i === 0 && "col-span-2 sm:col-span-1")}
              captionClassName="text-gray-300"
            />
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link to="/media" className="inline-flex min-h-11 items-center text-yellow-500 underline-offset-4 hover:underline">
            More videos, photos and credits
          </Link>
        </p>

        <div className="mt-12 border-t border-white/10 pt-10">
          <h3 className="text-center font-sans text-xs font-medium uppercase tracking-[0.3em] text-yellow-500">Recent events</h3>
          <ul className="mt-6 grid gap-6 text-center sm:grid-cols-3">
            {recentEvents.map((event) => (
              <li key={event.name}>
                <p className="font-medium text-white">{event.name}</p>
                <p className="mt-1 text-sm text-gray-400">{event.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 px-4 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }} 
          className="mb-12 text-center"
        >
          <h2 className="text-4xl md:text-6xl font-libre-baskerville text-white mb-6">Moments of Elegance</h2>
          <div className="w-20 h-[2px] bg-yellow-500/40 mx-auto mb-8" />
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            From black-tie galas and hotel bars to weddings and private parties.
          </p>
        </motion.div>

        <div className="relative mb-16 group">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-zinc-900 aspect-video md:aspect-auto md:h-[75vh]"
            >
              {currentItem.type === "video" ? (
                <div className="relative w-full h-full flex items-center justify-center">
                  <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110">
                    <source src={currentItem.src} type="video/mp4" />
                  </video>
                  <video autoPlay loop muted playsInline className="relative z-10 max-w-full max-h-full object-contain shadow-2xl">
                    <source src={currentItem.src} type="video/mp4" />
                  </video>
                </div>
              ) : (
                <>
                  {currentItem.portrait && (
                    <img src={currentItem.src} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-2xl" />
                  )}
                  <img src={currentItem.src} alt={currentItem.alt} className={cn("relative h-full w-full", currentItem.portrait ? "object-contain" : "object-cover")} />
                </>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </AnimatePresence>
        </div>

        <Carousel
          opts={{ align: "center", loop: true, dragFree: true }}
          plugins={[WheelGesturesPlugin()]}
          setApi={setApi}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {galleryItems.map((item, index) => (
              <CarouselItem key={index} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
                <motion.button
                  type="button"
                  aria-label={`Show: ${item.alt}`}
                  aria-current={selectedIndex === index}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => api?.scrollTo(index)}
                  className={cn(
                    "relative block w-full cursor-pointer focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-500 rounded-2xl overflow-hidden transition-all duration-500 h-40 border-2",
                    selectedIndex === index
                      ? "border-yellow-500/60 shadow-lg shadow-yellow-500/10"
                      : "border-transparent opacity-50 hover:opacity-100"
                  )}
                >
                  {item.type === "video" ? (
                    <div className="relative w-full h-full">
                      <img src={item.poster || "/fallback-poster.jpg"} alt="" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="bg-white/10 backdrop-blur-md rounded-full p-3 border border-white/20">
                          <Play className="w-6 h-6 text-white fill-white" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img src={item.src} alt="" loading="lazy" className="w-full h-full object-cover" />
                  )}
                </motion.button>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-16 bg-zinc-900/50 hover:bg-zinc-800 text-white border-white/10" />
          <CarouselNext className="hidden md:flex -right-16 bg-zinc-900/50 hover:bg-zinc-800 text-white border-white/10" />
        </Carousel>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28 px-4 bg-zinc-950">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-5xl mx-auto text-center space-y-14"
        >
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold font-libre-baskerville text-white leading-tight tracking-tight uppercase">
              AN UNFORGETTABLE <br /> <span className="text-yellow-500/90">MUSICAL EXPERIENCE</span>
            </h2>
            <p className="text-xl md:text-2xl leading-relaxed text-gray-300 font-light max-w-3xl mx-auto">
              Elevate your event with the refined artistry of Daniele Buatti, a masterful pianist and captivating vocalist whose presence transforms any space.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 text-left pt-12 border-t border-white/5">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6">
                <Music className="w-6 h-6 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-libre-baskerville text-white">Performance Style</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                Blending virtuosic piano performance with warm, sophisticated vocals, Daniele delivers a refined piano-bar experience, tailored impeccably to upscale weddings and luxury venues.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center mb-6">
                <Star className="w-6 h-6 text-yellow-500" />
              </div>
              <h3 className="text-2xl font-libre-baskerville text-white">Curated Repertoire</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                From timeless jazz standards and classic soul to contemporary reimagined hits, every set is thoughtfully curated to complement the unique atmosphere of your gathering.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonial */}
      <section className="py-20 px-4 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
            ))}
          </div>
          <p className="text-xl md:text-2xl font-light text-gray-300 leading-relaxed italic">
            "Nothing quite compares to the atmosphere of a live piano performance and Daniele Buatti has it all covered – any room, any mood, genre or occasion, he'll make sure it's a night to remember. Highly recommend. Book him for your next special event!"
          </p>
          <p className="text-yellow-500 text-sm uppercase tracking-widest font-medium">Tommy</p>
        </motion.div>
      </section>

      {/* Photos from Tommy's event */}
      <section className="px-4 pb-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row gap-4"
        >
          {tommyEventPhotos.map((photo) => (
            <div
              key={photo.src}
              style={{ "--aspect": photo.aspect, aspectRatio: photo.aspect } as React.CSSProperties}
              className="md:[flex:var(--aspect)_1_0%] rounded-2xl overflow-hidden border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-zinc-900"
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full h-full object-cover" />
            </div>
          ))}
        </motion.div>
      </section>

      {/* Personal note on weddings */}
      <section className="px-4 pb-8">
        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center border-t border-white/10 pt-16"
        >
          <blockquote className="text-xl md:text-2xl font-serif font-light italic leading-relaxed text-gray-300">
            "I understand that wedding planning can be unpredictable. My goal is to step in and ensure the music for your ceremony is seamless, elegant, and exactly as you envisioned, no matter the timeline."
          </blockquote>
          <figcaption className="mt-6 text-yellow-500 text-sm uppercase tracking-widest font-medium">Daniele Buatti</figcaption>
        </motion.figure>
      </section>

      {/* Contact Form Section */}
      <section id="enquire" className="scroll-mt-20 py-20 md:py-28 px-4 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-5 gap-16 items-start"
        >
          <div className="lg:col-span-2 space-y-8">
            <h3 className="text-4xl md:text-5xl font-libre-baskerville text-white leading-tight">
              Enquire About <br /> <span className="text-yellow-500/90">Your Event</span>
            </h3>
            <p className="text-gray-400 font-light leading-relaxed text-lg">
              Daniele is available for select bookings across Australia and internationally. Please provide your event details to receive a tailored proposal.
            </p>
            
            <div className="space-y-6 pt-8">
              <a href="tel:+61424174067" className="group flex w-fit items-center gap-4 rounded-full pr-4 text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-500">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-all">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="font-light">0424 174 067</span>
              </a>
              <a href="mailto:info@danielebuatti.com" className="group flex w-fit items-center gap-4 rounded-full pr-4 text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-500">
                <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-all">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="font-light">info@danielebuatti.com</span>
              </a>
            </div>
          </div>

          <Card className="lg:col-span-3 bg-zinc-900/40 border border-white/5 backdrop-blur-xl shadow-2xl rounded-3xl p-8 md:p-12">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleContactSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="firstName" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest">First Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="First name" className="bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-yellow-500/50 transition-all h-12 rounded-xl" />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="lastName" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Last Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Last name" className="bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-yellow-500/50 transition-all h-12 rounded-xl" />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Email Address</FormLabel>
                    <FormControl>
                      <Input {...field} type="email" placeholder="your@email.com" className="bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-yellow-500/50 h-12 rounded-xl" />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )} />

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Phone</FormLabel>
                      <FormControl>
                        <Input {...field} type="tel" placeholder="Your phone number" className="bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-yellow-500/50 h-12 rounded-xl" />
                      </FormControl>
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="suburb" render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Suburb / Area</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="e.g. Toorak" className="bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-yellow-500/50 h-12 rounded-xl" />
                      </FormControl>
                    </FormItem>
                  )} />
                </div>

                <FormField control={form.control} name="eventDescription" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Event Details</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={4} placeholder="Event type, date, venue, and any special requests..." className="bg-black/40 border-white/10 text-white placeholder:text-white/20 focus:border-yellow-500/50 resize-none rounded-xl" />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )} />

                <FormField control={form.control} name="pianoType" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest">Instrument Availability</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-black/40 border-white/10 text-white h-12 rounded-xl focus:ring-yellow-500/50">
                          <SelectValue placeholder="Is there a piano at the venue?" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-zinc-900 border border-white/10 text-white rounded-xl">
                        <SelectItem value="grand-piano">Grand Piano</SelectItem>
                        <SelectItem value="upright-piano">Upright Piano</SelectItem>
                        <SelectItem value="digital-piano">Digital Piano / Keyboard</SelectItem>
                        <SelectItem value="none">None – please provide</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )} />

                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="w-full bg-yellow-500 text-black hover:bg-yellow-400 font-bold text-lg py-7 rounded-xl shadow-xl shadow-yellow-500/10 transition-all duration-300 mt-4"
                >
                  {loading ? "Sending..." : "Send enquiry"}
                </Button>
              </form>
            </Form>
          </Card>
        </motion.div>
      </section>

    </div>
  );
};

export default LivePianoServicesPage;