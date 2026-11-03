import { useEffect, useState, type ChangeEvent } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Home as HomeIcon, Upload, X } from "lucide-react";
import { SEO } from "@/components/SEO";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { serviceCategories } from "@/data/services";
import { submitQuote } from "@/lib/api";

const step1Schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20),
  email: z.preprocess(
    (value) => {
      if (typeof value !== "string") return value;
      const trimmed = value.trim();
      return trimmed === "" ? undefined : trimmed;
    },
    z.string().email("Invalid email").max(255).optional()
  ),
  district: z.enum(["Kathmandu", "Bhaktapur", "Lalitpur", "Hetauda"], {
    errorMap: () => ({ message: "Please select your district" }),
  }),
});

const step2Schema = z.object({
  services: z.array(z.string()).min(1, "Select at least one service"),
});

const step3Schema = z.object({
  budget: z.string().min(1, "Please select a budget"),
  timeline: z.string().min(1, "Please select a timeline"),
  description: z.string().trim().min(10, "Please tell us more").max(2000),
  website: z.string().max(0).optional().or(z.literal("")),
});

const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema);
type QuoteData = z.infer<typeof fullSchema>;

const budgets = ["Under NPR 1 Lakh", "NPR 1–5 Lakh", "NPR 5–15 Lakh", "NPR 15–50 Lakh", "Above NPR 50 Lakh"];
const timelines = ["ASAP (within 2 weeks)", "Within 1 month", "1–3 months", "3–6 months", "Just exploring"];

const Quote = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceImages, setReferenceImages] = useState<File[]>([]);
  const [referenceImageError, setReferenceImageError] = useState<string | null>(null);

  const form = useForm<QuoteData>({
    resolver: zodResolver(fullSchema),
    mode: "onTouched",
    defaultValues: { services: [], website: "" },
  });
  const { register, handleSubmit, trigger, watch, setValue, formState: { errors, isSubmitting } } = form;

  const selectedServices = watch("services") || [];

  useEffect(() => {
    const requestedService = searchParams.get("service");
    const matchingService = requestedService
      ? serviceCategories.flatMap((category) => category.services).find((service) => service.name === requestedService)
      : undefined;

    if (matchingService) {
      setValue("services", [matchingService.name], { shouldValidate: true });
    }
  }, [searchParams, setValue]);

  const handleReferenceImagesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length > 3) {
      setReferenceImageError("Maximum 3 images allowed");
      event.target.value = "";
      return;
    }

    setReferenceImageError(null);
    setReferenceImages(files);
    event.target.value = "";
  };

  const removeReferenceImage = (indexToRemove: number) => {
    setReferenceImages((current) => current.filter((_, index) => index !== indexToRemove));
    setReferenceImageError(null);
  };

  const next = async () => {
    const fields: (keyof QuoteData)[] = step === 1
      ? ["name", "phone", "email", "district"]
      : step === 2 ? ["services"] : [];
    const ok = await trigger(fields);
    if (ok) setStep((s) => Math.min(3, s + 1));
  };

  const onSubmit = async (data: QuoteData) => {
    setSubmitError(null);

    const result = await submitQuote({
      name: data.name,
      phone: data.phone,
      email: data.email,
      location: data.district,
      services: data.services,
      budget_range: data.budget,
      timeline: data.timeline,
      description: data.description,
      referenceImages,
    });

    if (!result.success) {
      setSubmitError(
        typeof result.error === 'string'
          ? result.error
          : result.error?.message
          || result.error?.details
          || "Something went wrong. Please try again."
      );
      return;
    }

    setDone(true);
  };

  const toggleService = (name: string, checked: boolean) => {
    const set = new Set(selectedServices);
    if (checked) set.add(name); else set.delete(name);
    setValue("services", Array.from(set), { shouldValidate: true });
  };

  const progress = (step / 3) * 100;

  return (
    <>
      <SEO
        title="Get a Free Quote | Home Nepal Solution"
        description="Request a free, no-obligation quote for your construction, interior, or roofing project in Kathmandu, Bhaktapur & Lalitpur."
      />
      <PageHero title="Get a Free Quote" subtitle="Tell us about your project — we'll respond within 24 hours." breadcrumb="Get a Quote" />

      <section className="py-16 md:py-20 bg-surface">
        <div className="container mx-auto max-w-3xl">
          {done ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-card border border-border rounded-2xl p-10 md:p-14 text-center shadow-elegant">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-20 h-20 mx-auto rounded-full bg-secondary/10 text-secondary flex items-center justify-center">
                <HomeIcon className="w-10 h-10" />
              </motion.div>
              <h2 className="mt-6 text-3xl md:text-4xl font-bold text-primary">Thank you! 🎉</h2>
              <p className="mt-4 text-muted-foreground max-w-md mx-auto">
                We've received your request. Our team will contact you within <span className="font-semibold text-primary">24 hours</span>.
              </p>
              <Button variant="hero" className="mt-8" onClick={() => { setDone(false); setStep(1); form.reset({ services: [], website: "" }); }}>
                Submit Another Request
              </Button>
            </motion.div>
          ) : (
            <div className="bg-card border border-border rounded-2xl p-6 md:p-10 shadow-card">
              {/* Progress */}
              <div className="mb-8">
                <div className="flex justify-between text-xs font-semibold text-muted-foreground mb-2">
                  <span className={step >= 1 ? "text-secondary" : ""}>1. Personal Info</span>
                  <span className={step >= 2 ? "text-secondary" : ""}>2. Services</span>
                  <span className={step >= 3 ? "text-secondary" : ""}>3. Project Details</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div className="h-full bg-gradient-to-r from-secondary to-accent" initial={false} animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
                </div>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <input type="text" tabIndex={-1} autoComplete="off" {...register("website")} className="hidden" aria-hidden />

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                      <h2 className="text-2xl font-bold text-primary">Let's start with you</h2>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="q-name">Full Name</Label>
                          <Input id="q-name" autoComplete="name" {...register("name")} />
                          {errors.name && <p className="text-xs text-destructive mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <Label htmlFor="q-phone">Phone</Label>
                          <Input id="q-phone" type="tel" autoComplete="tel" {...register("phone")} />
                          {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone.message}</p>}
                        </div>
                        <div>
                          <Label htmlFor="q-email">Email (optional)</Label>
                          <Input id="q-email" type="email" autoComplete="email" {...register("email")} />
                          {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
                        </div>
                        <div>
                          <Label htmlFor="q-district">Location / District</Label>
                          <select id="q-district" {...register("district")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" defaultValue="">
                            <option value="" disabled>Select location</option>
                            <option value="Kathmandu">Kathmandu</option>
                            <option value="Bhaktapur">Bhaktapur</option>
                            <option value="Lalitpur">Lalitpur</option>
                            <option value="Hetauda">Hetauda</option>
                          </select>
                          {errors.district && <p className="text-xs text-destructive mt-1">{errors.district.message}</p>}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                      <h2 className="text-2xl font-bold text-primary">Which services do you need?</h2>
                      <p className="text-sm text-muted-foreground">Select all that apply.</p>

                      <div className="space-y-5">
                        {serviceCategories.map((cat) => (
                          <div key={cat.id} className="border border-border rounded-xl p-4">
                            <div className="font-bold text-primary mb-3">{cat.emoji} {cat.title}</div>
                            <div className="grid sm:grid-cols-2 gap-2">
                              {cat.services.map((s) => {
                                const checked = selectedServices.includes(s.name);
                                return (
                                  <label key={s.name} className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-smooth ${checked ? "border-secondary bg-secondary/5" : "border-border hover:border-secondary/50"}`}>
                                    <Checkbox checked={checked} onCheckedChange={(c) => toggleService(s.name, !!c)} />
                                    <span className="text-sm">{s.name}</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                      {errors.services && <p className="text-xs text-destructive mt-1">{errors.services.message as string}</p>}
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                      <h2 className="text-2xl font-bold text-primary">Project details</h2>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="q-budget">Budget Range</Label>
                          <select id="q-budget" {...register("budget")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" defaultValue="">
                            <option value="" disabled>Select budget</option>
                            {budgets.map((b) => <option key={b}>{b}</option>)}
                          </select>
                          {errors.budget && <p className="text-xs text-destructive mt-1">{errors.budget.message}</p>}
                        </div>
                        <div>
                          <Label htmlFor="q-timeline">Timeline</Label>
                          <select id="q-timeline" {...register("timeline")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" defaultValue="">
                            <option value="" disabled>Select timeline</option>
                            {timelines.map((t) => <option key={t}>{t}</option>)}
                          </select>
                          {errors.timeline && <p className="text-xs text-destructive mt-1">{errors.timeline.message}</p>}
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="q-desc">Project Description</Label>
                        <Textarea id="q-desc" rows={5} placeholder="Describe your project, requirements, etc." autoComplete="off" {...register("description")} />
                        {errors.description && <p className="text-xs text-destructive mt-1">{errors.description.message}</p>}
                      </div>
                      <div>
                        <Label htmlFor="q-files">Reference Images (optional)</Label>
                        <p className="mt-1 text-xs text-muted-foreground">Upload photos of your space or inspiration images (max 3 files, 5MB each)</p>
                        <label htmlFor="q-files" className="mt-3 flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-secondary/5 px-6 py-8 text-center cursor-pointer transition-smooth hover:border-secondary/70 hover:bg-secondary/10">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                            <Upload className="h-6 w-6" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-primary">Click to upload images</p>
                            <p className="text-xs text-muted-foreground">JPEG, PNG, or WebP only</p>
                          </div>
                          <input
                            id="q-files"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            className="hidden"
                            onChange={handleReferenceImagesChange}
                          />
                        </label>
                        {referenceImageError && <p className="mt-2 text-xs text-destructive">{referenceImageError}</p>}
                        {referenceImages.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {referenceImages.map((file, index) => (
                              <div key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3 py-2">
                                <span className="text-sm text-primary truncate">{file.name}</span>
                                <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeReferenceImage(index)}>
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Nav */}
                <div className="mt-8 flex items-center justify-between gap-3">
                  <Button type="button" variant="navyOutline" onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}>
                    <ArrowLeft className="w-4 h-4" /> Back
                  </Button>
                  {step < 3 ? (
                    <Button type="button" variant="hero" onClick={next}>
                      Next <ArrowRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="gold" disabled={isSubmitting}>
                      {isSubmitting ? (referenceImages.length > 0 ? "Uploading..." : "Sending...") : <>Submit Request <Check className="w-4 h-4" /></>}
                    </Button>
                  )}
                </div>

                {submitError && (
                  <p className="mt-4 text-sm text-red-700 bg-red-50 rounded-lg p-3">{submitError}</p>
                )}
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Quote;
