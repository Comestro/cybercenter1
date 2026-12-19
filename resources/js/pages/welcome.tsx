import React from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import { 
    Send, 
    ArrowDownToLine, 
    Smartphone, 
    Tv, 
    Zap, 
    Flame, 
    TrainTrack, 
    Plane, 
    Bus, 
    Printer, 
    Layers, 
    FileText, 
    CheckCircle2, 
    Clock, 
    MapPin, 
    Phone, 
    ShieldCheck, 
    CreditCard, 
    ArrowRight
} from 'lucide-react';
import { dashboard, login, register } from '@/routes';

export default function Welcome() {
    const { auth, currentTeam } = usePage().props;
    const dashboardUrl = currentTeam ? dashboard(currentTeam.slug) : '/';
    const posUrl = currentTeam ? `/${currentTeam.slug}/pos` : '/pos';

    const services = [
        {
            title: 'Banking & Money Transfer',
            desc: 'Instant Money Transfer (DMT), AEPS Cash Withdrawal, Mini Statement, Cash Deposit to any Bank.',
            icon: Send,
            color: 'from-blue-600 to-indigo-600',
            tag: 'Instant 24x7',
        },
        {
            title: 'Mobile & DTH Recharge',
            desc: 'Jio, Airtel, Vi, BSNL, Tata Play, Airtel DTH, DishTV fast recharges with best cashback offers.',
            icon: Smartphone,
            color: 'from-purple-600 to-pink-600',
            tag: 'All Operators',
        },
        {
            title: 'Electricity & Gas Bill Pay',
            desc: 'Bijli Bill payment, LPG Gas Cylinder refill booking, Water, Broadband & Fastag recharge.',
            icon: Zap,
            color: 'from-amber-500 to-orange-600',
            tag: 'Official BBPS',
        },
        {
            title: 'Ticket Booking (IRCTC, Flight, Bus)',
            desc: 'Train Tatkal & General tickets, domestic & international flight booking, AC Sleeper bus seats.',
            icon: TrainTrack,
            color: 'from-emerald-600 to-teal-600',
            tag: 'Authorized Agent',
        },
        {
            title: 'Printout, Xerox & Lamination',
            desc: 'Color & B/W HD printouts, PVC Aadhaar/Voter Card print, Spiral Binding, Document Lamination.',
            icon: Printer,
            color: 'from-slate-700 to-slate-900',
            tag: 'High Quality',
        },
        {
            title: 'Online Forms & Cyber Services',
            desc: 'PAN Card new/correction, Passport apply, Job application forms, Caste/Income certificates.',
            icon: FileText,
            color: 'from-cyan-600 to-blue-700',
            tag: 'Govt Services',
        },
    ];

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-blue-600 selection:text-white">
            <Head title="Cyber Center & Digital Seva Kendra - Online Services" />

            {/* Navigation Header */}
            <header className="sticky top-0 z-50 border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 font-extrabold text-white shadow-lg shadow-blue-500/20">
                            ⚡
                        </div>
                        <div>
                            <span className="text-lg font-black tracking-tight text-white">
                                APNA CYBER CENTER
                            </span>
                            <span className="block text-[10px] font-medium text-neutral-400">
                                Digital Seva & Multi-Services Point
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {auth.user ? (
                            <div className="flex items-center gap-2">
                                <Link
                                    href={posUrl}
                                    className="hidden rounded-xl border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-400 hover:bg-blue-500/20 sm:inline-flex items-center gap-1.5"
                                >
                                    <Smartphone className="h-3.5 w-3.5" />
                                    Touch POS Screen
                                </Link>
                                <Link
                                    href={dashboardUrl}
                                    className="rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-bold text-white shadow-md hover:bg-blue-500"
                                >
                                    Admin Dashboard →
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <Link
                                    href={login()}
                                    className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-1.5 text-xs font-semibold text-neutral-200 hover:bg-neutral-850"
                                >
                                    Staff / Admin Login
                                </Link>
                                <Link
                                    href={register()}
                                    className="rounded-xl bg-blue-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-blue-500"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero Banner / Advertisement */}
            <section className="relative overflow-hidden px-4 pt-12 pb-16 sm:px-6 lg:px-8">
                {/* Background Glow */}
                <div className="absolute top-1/4 left-1/2 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/15 blur-3xl" />
                <div className="absolute top-1/3 right-1/4 -z-10 h-72 w-72 rounded-full bg-purple-600/15 blur-3xl" />

                <div className="mx-auto max-w-4xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-3.5 py-1.5 text-xs font-semibold text-blue-400">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        Aapki Har Zaroorat Ka Ek Hi Samadhan - All Services Under One Roof
                    </div>

                    <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-5xl sm:leading-tight">
                        Banking, Tickets, Bill Payment & Cyber Services Point
                    </h1>

                    <p className="mt-4 text-base text-neutral-300 sm:text-lg">
                        Ghar baithe ya dukan par aakar payein sabhi digital suvidhayein: Money Transfer, AEPS Cash Nikaasi, Train/Flight Ticket Booking, Bijli Bill, Mobile Recharge aur High Quality Printout.
                    </p>

                    {/* Quick Features Row */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-neutral-300 sm:gap-8 sm:text-sm">
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-amber-400" />
                            <span>Subah 8:00 AM se Raat 9:00 PM</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4 text-emerald-400" />
                            <span>100% Safe & Secure Transaction</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CreditCard className="h-4 w-4 text-blue-400" />
                            <span>All UPI / Cards / Cash Accepted</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid (Customer Advertisement) */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-black text-white sm:text-3xl">
                        Hamari Pramukh Suvidhayein (Our Services)
                    </h2>
                    <p className="mt-1 text-sm text-neutral-400">
                        Aapke shahar ki sabse bharosemand digital seva dukan
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={idx}
                                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-all hover:border-neutral-700 hover:bg-neutral-900 hover:shadow-xl"
                            >
                                <div>
                                    <div className="flex items-center justify-between">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr ${item.color} text-white shadow-md`}>
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <span className="rounded-full border border-neutral-700 bg-neutral-800 px-2.5 py-0.5 text-[10px] font-semibold text-neutral-300">
                                            {item.tag}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                                        {item.desc}
                                    </p>
                                </div>

                                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-blue-400">
                                    <span>Available at Counter</span>
                                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Shop Address & Contact Card */}
            <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-950 p-6 sm:p-10 shadow-2xl">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                                Visit Our Shop
                            </span>
                            <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                                Aaj hi sampark karein ya dukan par aaiye
                            </h3>
                            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                                Kisi bhi form bharne, emergency money transfer, ya ticket booking ke liye humse sampark karein.
                            </p>

                            <div className="mt-6 space-y-3 text-sm text-neutral-300">
                                <div className="flex items-center gap-3">
                                    <MapPin className="h-5 w-5 text-rose-500 shrink-0" />
                                    <span>Main Market, Near Central Bank, City Center</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Phone className="h-5 w-5 text-emerald-500 shrink-0" />
                                    <span>+91 98765 43210 (Call & WhatsApp)</span>
                                </div>
                            </div>
                        </div>

                        {/* Admin / POS Quick Launch Card */}
                        <div className="flex flex-col gap-4 rounded-2xl border border-neutral-800 bg-neutral-950/80 p-6">
                            <h4 className="font-bold text-white text-base">
                                Shop Owner & Staff Area
                            </h4>
                            <p className="text-xs text-neutral-400">
                                Tablet se dukan ka daily hisab, touch-entry aur bank balances manage karein.
                            </p>

                            <div className="mt-2 flex flex-col gap-2.5">
                                {auth.user ? (
                                    <>
                                        <Link
                                            href={posUrl}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500"
                                        >
                                            <Smartphone className="h-4 w-4" />
                                            Open Touch POS (Tablet View)
                                        </Link>
                                        <Link
                                            href={dashboardUrl}
                                            className="flex items-center justify-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm font-bold text-neutral-200 hover:bg-neutral-800"
                                        >
                                            Admin Dashboard & Ledger
                                        </Link>
                                    </>
                                ) : (
                                    <Link
                                        href={login()}
                                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white hover:bg-blue-500"
                                    >
                                        Login to Open Tablet POS / Admin
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-neutral-900 bg-neutral-950 py-6 text-center text-xs text-neutral-500">
                © {new Date().getFullYear()} Apna Cyber Center & Digital Services. All rights reserved.
            </footer>
        </div>
    );
}
