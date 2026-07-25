
"use client";

import {
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  AlertCircle,
  ArrowRight,
  FileCheck,
  LoaderCircle,
  MessageSquareWarning,
  Send,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import {
  AnimatePresence,
  motion as m,
} from "framer-motion";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCreateGrievance } from "@/hooks/use-grievances";

import {
  createGrievanceSchema,
  type CreateGrievanceData,
} from "@/types/public-grievance";

/*
 * Form ka initial data.
 * Field names backend/schema ke exactly same hain.
 */
const initialFormData: CreateGrievanceData = {
  full_name: "",
  mobile_number: "",
  email: "",
  complaint_category: "",
  municipal_ward: "",
  incident_address: "",
  description: "",
};

/*
 * Complaint category options.
 */
const complaintCategories = [
  {
    value: "Sanitation",
    label: "Sanitation / Garbage Dumping",
  },
  {
    value: "Water Supply",
    label: "Water Supply / Pipeline Leakage",
  },
  {
    value: "Roads",
    label: "Potholes / Damaged Roadways",
  },
  {
    value: "Streetlights",
    label: "Street Lights Malfunction",
  },
  {
    value: "Encroachments",
    label: "Illegal Encroachment",
  },
];

/*
 * Etah ke 25 ward.
 */
const wardNumbers = Array.from(
  { length: 25 },
  (_, index) => index + 1
);

export default function PublicGrievance() {
  /*
   * Successfully submit hone ke baad
   * form ki jagah success screen show hogi.
   */
  const [submitted, setSubmitted] =
    useState(false);

  /*
   * Backend grievance id se tracking code banega.
   */
  const [complaintId, setComplaintId] =
    useState("");

  /*
   * Frontend Zod validation error.
   */
  const [validationError, setValidationError] =
    useState("");

  /*
   * Form state.
   */
  const [formData, setFormData] =
    useState<CreateGrievanceData>(
      initialFormData
    );

  /*
   * TanStack Query POST mutation.
   */
  const createGrievanceMutation =
    useCreateGrievance();

  /*
   * Input change hone par old success/error
   * states clear karna.
   */
  const resetMessages = () => {
    setValidationError("");

    if (
      createGrievanceMutation.isError ||
      createGrievanceMutation.isSuccess
    ) {
      createGrievanceMutation.reset();
    }
  };

  /*
   * Text input aur textarea handle karna.
   */
  const handleInputChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    const fieldName =
      name as keyof CreateGrievanceData;

    /*
     * Mobile number me sirf digits
     * aur maximum 10 characters.
     */
    const updatedValue =
      fieldName === "mobile_number"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((previousData) => ({
      ...previousData,
      [fieldName]: updatedValue,
    }));

    resetMessages();
  };

  /*
   * Complaint category Select handle karna.
   *
   * Base UI Select string ke saath null bhi
   * return kar sakta hai.
   */
  const handleCategoryChange = (
    value: string | null
  ) => {
    if (value === null) {
      return;
    }

    setFormData((previousData) => ({
      ...previousData,
      complaint_category: value,
    }));

    resetMessages();
  };

  /*
   * Municipal ward Select handle karna.
   */
  const handleWardChange = (
    value: string | null
  ) => {
    if (value === null) {
      return;
    }

    setFormData((previousData) => ({
      ...previousData,
      municipal_ward: value,
    }));
   

    resetMessages();
  };

  /*
   * Form submit.
   */
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setValidationError("");

    /*
     * API call se pehle frontend validation.
     */
    const validation =
      createGrievanceSchema.safeParse(formData);

    if (!validation.success) {
      setValidationError(
        validation.error.issues[0]?.message ??
          "Please enter valid grievance details."
      );

      return;
    }

    /*
     * POST /grievance API request.
     */
    createGrievanceMutation.mutate(
      validation.data,
      {
        onSuccess: (createdGrievance) => {
          /*
           * Backend response:
           *
           * {
           *   id: 12,
           *   full_name: "...",
           *   ...
           * }
           *
           * Tracking code:
           * ETAH-GRV-000012
           */
          const trackingCode = `ETAH-GRV-${String(
            createdGrievance.id
          ).padStart(6, "0")}`;

          setComplaintId(trackingCode);
          setSubmitted(true);
        },

        onError: (error) => {
          console.error(
            "Grievance submission failed:",
            error
          );
        },
      }
    );
  };

  /*
   * Form fields clear karna.
   */
  const handleClearForm = () => {
    setFormData(initialFormData);
    setValidationError("");
    createGrievanceMutation.reset();
  };

  /*
   * Success screen se dubara form open karna.
   */
  const handleRegisterAnother = () => {
    setSubmitted(false);
    setComplaintId("");
    setFormData(initialFormData);
    setValidationError("");
    createGrievanceMutation.reset();
  };

  /*
   * Top button click hone par form tak scroll.
   */
  const scrollToForm = () => {
    const formSection =
      document.getElementById(
        "grievance-form-section"
      );

    formSection?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-white py-20 lg:py-28">
      {/* Background Decorations */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-100 opacity-40 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-100 opacity-40 blur-3xl" />

      <div className="container mx-auto px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-20 grid items-center gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <MessageSquareWarning className="h-4 w-4" />

              Public Grievance Redressal System
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
              Your Voice Matters,

              <span className="block text-blue-600">
                And We Act On It
              </span>
            </h1>

            <p className="mb-6 text-lg leading-relaxed text-slate-600">
              Nagar Palika Parishad Etah is
              committed to delivering a responsive
              and responsible grievance redressal
              ecosystem. Citizens are encouraged to
              report civic issues affecting daily
              life.
            </p>

            <p className="mb-8 text-lg leading-relaxed text-slate-600">
              Each grievance registered is tracked
              through a structured monitoring system,
              ensuring timely resolution by the
              concerned department.
            </p>

            <div className="mb-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-slate-900">
                  Transparent Tracking
                </h4>

                <p className="mt-1 text-sm text-slate-600">
                  Monitor complaint status at every
                  stage.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <h4 className="font-semibold text-slate-900">
                  Quick Resolution
                </h4>

                <p className="mt-1 text-sm text-slate-600">
                  Faster response by concerned
                  departments.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                type="button"
                onClick={scrollToForm}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-8 py-6 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-xl"
              >
                Submit Your Grievance

                <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1400&auto=format&fit=crop"
                alt="Public Grievance Redressal"
                className="h-[550px] w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-8 left-6 right-6 rounded-2xl bg-white p-6 shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-100 p-3">
                  <ShieldCheck className="h-8 w-8 text-green-600" />
                </div>

                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Grievance Redressal Portal
                  </h4>

                  <p className="text-sm text-slate-600">
                    Quick • Transparent •
                    Citizen-Centric
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-6 -top-6 rounded-2xl bg-blue-600 px-6 py-5 text-white shadow-xl">
              <div className="text-3xl font-bold">
                24/7
              </div>

              <div className="text-sm opacity-90">
                Citizen Support System
              </div>
            </div>
          </div>
        </div>

        {/* Grievance Form Container */}
        <div
          id="grievance-form-section"
          className="mt-12 scroll-mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
        >
          {/* Form Header */}
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-700 to-indigo-800 px-8 py-5 text-white">
            <ShieldAlert className="h-6 w-6 text-amber-400" />

            <div>
              <h2 className="text-base font-extrabold uppercase tracking-wider">
                Grievance Submission Form
              </h2>

              <p className="text-[10px] font-bold text-slate-300">
                Please fill in correct details. False
                complaints are subject to legal
                checks.
              </p>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                /*
                 * Success Screen
                 */
                <m.div
                  key="success"
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.95,
                  }}
                  className="mx-auto flex max-w-md flex-col items-center justify-center space-y-4 py-12 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 text-emerald-500 shadow-inner">
                    <FileCheck className="h-8 w-8" />
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-800">
                    Grievance Registered Successfully
                  </h3>

                  <p className="text-xs font-semibold leading-relaxed text-slate-500">
                    Thank you,{" "}

                    <span className="font-black text-blue-700">
                      {formData.full_name}
                    </span>

                    . Your complaint has been
                    submitted successfully. Your
                    tracking code is:
                  </p>

                  <span className="block rounded-xl border border-slate-200 bg-slate-100 px-5 py-2.5 font-mono text-sm font-black uppercase tracking-widest text-slate-800">
                    {complaintId}
                  </span>

                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Complaint registered for mobile
                    number +91-
                    {formData.mobile_number}.
                  </p>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleRegisterAnother}
                    className="mt-4 cursor-pointer rounded-lg px-4 py-2 text-xs font-bold"
                  >
                    Register Another Grievance
                  </Button>
                </m.div>
              ) : (
                /*
                 * Grievance Form
                 */
                <m.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Name, Mobile and Email */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {/* Full Name */}
                    <div>
                      <Label
                        htmlFor="full_name"
                        className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                      >
                        Your Full Name
                      </Label>

                      <Input
                        id="full_name"
                        required
                        minLength={2}
                        maxLength={120}
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold focus-visible:ring-blue-500"
                      />
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <Label
                        htmlFor="mobile_number"
                        className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                      >
                        Mobile Number
                      </Label>

                      <Input
                        id="mobile_number"
                        required
                        type="tel"
                        name="mobile_number"
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        minLength={10}
                        maxLength={10}
                        value={
                          formData.mobile_number
                        }
                        onChange={handleInputChange}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold focus-visible:ring-blue-500"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <Label
                        htmlFor="email"
                        className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                      >
                        Email Address
                      </Label>

                      <Input
                        id="email"
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="rahul@domain.com"
                        className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold focus-visible:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Category and Ward */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Complaint Category */}
                    <div>
                      <Label
                        htmlFor="complaint_category"
                        className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                      >
                        Complaint Category
                      </Label>

                      <Select
                        required
                        value={
                          formData.complaint_category ||
                          null
                        }
                        onValueChange={
                          handleCategoryChange
                        }
                      >
                        <SelectTrigger
                          id="complaint_category"
                          className="h-auto w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold focus:ring-blue-500"
                        >
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>

                        <SelectContent>
                          {complaintCategories.map(
                            (category) => (
                              <SelectItem
                                key={category.value}
                                value={category.value}
                              >
                                {category.label}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Municipal Ward */}
                    <div>
                      <Label
                        htmlFor="municipal_ward"
                        className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                      >
                        Select Municipal Ward
                      </Label>

                      <Select
                        required
                        value={
                          formData.municipal_ward ||
                          null
                        }
                        onValueChange={
                          handleWardChange
                        }
                      >
                        <SelectTrigger
                          id="municipal_ward"
                          className="h-auto w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold focus:ring-blue-500"
                        >
                          <SelectValue placeholder="Select Ward" />
                        </SelectTrigger>

                        <SelectContent>
                          {wardNumbers.map(
                            (wardNumber) => (
                              <SelectItem
                                key={wardNumber}
                                value={`Ward No. ${wardNumber}`}
                              >
                                Ward No. {wardNumber}
                              </SelectItem>
                            )
                          )}
                        </SelectContent>
                      </Select>
                    </div>


                  </div>

                  {/* Incident Address */}
                  <div>
                    <Label
                      htmlFor="incident_address"
                      className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                    >
                      Incident Landmark / Address
                    </Label>

                    <Input
                      id="incident_address"
                      required
                      minLength={5}
                      maxLength={255}
                      type="text"
                      name="incident_address"
                      value={
                        formData.incident_address
                      }
                      onChange={handleInputChange}
                      placeholder="e.g. Near Hanuman Temple, Railway Road"
                      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold focus-visible:ring-blue-500"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <Label
                      htmlFor="description"
                      className="mb-1 block text-[10px] font-bold uppercase text-slate-500"
                    >
                      Detailed Description of Grievance
                    </Label>

                    <Textarea
                      id="description"
                      required
                      minLength={10}
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={5}
                      placeholder="Please explain the issue and exact location"
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold focus-visible:ring-blue-500"
                    />
                  </div>

                  {/* Frontend Validation Error */}
                  {validationError && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
                      <AlertCircle className="h-5 w-5 shrink-0" />

                      <span>
                        {validationError}
                      </span>
                    </div>
                  )}

                  {/* Backend/API Error */}
                  {createGrievanceMutation.isError && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
                      <AlertCircle className="h-5 w-5 shrink-0" />

                      <span>
                        {createGrievanceMutation.error
                          instanceof Error
                          ? createGrievanceMutation
                              .error.message
                          : "Grievance submit nahi hui. Please try again."}
                      </span>
                    </div>
                  )}

                  {/* Information Message */}
                  <div className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs font-semibold text-amber-800">
                    <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />

                    <span>
                      Before submitting, please review
                      all inputs. Reference tickets
                      are logged directly into the
                      Chief Officer&apos;s dashboard
                      for verification audits.
                    </span>
                  </div>

                  {/* Form Buttons */}
                  <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleClearForm}
                      disabled={
                        createGrievanceMutation.isPending
                      }
                      className="cursor-pointer rounded-xl border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-500"
                    >
                      Clear Fields
                    </Button>

                    <Button
                      type="submit"
                      disabled={
                        createGrievanceMutation.isPending
                      }
                      className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-6 py-2.5 text-xs font-bold text-white shadow-md transition-all hover:scale-105 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {createGrievanceMutation.isPending ? (
                        <>
                          <LoaderCircle className="h-4 w-4 animate-spin" />

                          <span>
                            Submitting...
                          </span>
                        </>
                      ) : (
                        <>
                          <span>
                            Submit Official Grievance
                          </span>

                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </m.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
