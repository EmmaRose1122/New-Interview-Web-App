import React, { useState } from 'react';
import { MapPin, Phone, Building2, Globe, Clock, Lock, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function LandingPage() {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        fatherName: '',
        cnic: '',
        age: '',
        maritalStatus: '',
        email: '',
        phone: '',
        address: ''
    });
    const [files, setFiles] = useState({
        photo: null,
        cv: null
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e, type) => {
        if (e.target.files && e.target.files[0]) {
            setFiles({ ...files, [type]: e.target.files[0] });
        }
    };

    const uploadFile = async (file, folder) => {
        const fileName = `${folder}/${Date.now()}_${file.name.replace(/\s/g, '_')}`;
        const { data, error } = await supabase.storage
            .from('applicant-files')
            .upload(fileName, file);

        if (error) throw error;

        const { data: publicData } = supabase.storage
            .from('applicant-files')
            .getPublicUrl(fileName);

        return publicData.publicUrl;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (!files.photo || !files.cv) {
                alert('Please upload both Photo and CV');
                setLoading(false);
                return;
            }

            // Upload files
            const photoUrl = await uploadFile(files.photo, 'photos');
            const cvUrl = await uploadFile(files.cv, 'cvs');

            // Insert data
            const { error } = await supabase
                .from('job_applications')
                .insert([
                    {
                        full_name: formData.fullName,
                        father_name: formData.fatherName,
                        cnic: formData.cnic,
                        age: formData.age,
                        marital_status: formData.maritalStatus,
                        email: formData.email,
                        phone: formData.phone,
                        address: formData.address,
                        photo_url: photoUrl,
                        cv_url: cvUrl
                    }
                ]);

            if (error) throw error;

            alert('Application Submitted Successfully!');
            // Reset form
            setFormData({
                fullName: '',
                fatherName: '',
                cnic: '',
                age: '',
                maritalStatus: '',
                email: '',
                phone: '',
                address: ''
            });
            setFiles({ photo: null, cv: null });
            e.target.reset();

        } catch (error) {
            console.error('Error submitting application:', error);
            alert('Error submitting application: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-800">
            {/* Header */}
            <header className="bg-brand-blue text-white py-6 shadow-md">
                <div className="container mx-auto px-4 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-wide text-brand-gold">PARTS FINDER UAE</h1>
                        <p className="text-sm text-slate-300">Auto Spare Parts UAE</p>
                    </div>
                    <div className="hidden md:block text-right text-sm">
                        <p className="font-semibold">Business Bay, Dubai</p>
                        <p>+971 50 256 6002</p>
                    </div>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
                {/* Left Section: Company Profile */}
                <div className="lg:w-1/3 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-brand-gold">
                        <h2 className="text-xl font-bold mb-4 text-brand-blue border-b pb-2">Company Profile</h2>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-brand-gold mt-1" />
                                <div>
                                    <p className="font-semibold">Address</p>
                                    <p className="text-sm text-slate-600">Business Bay Office Tower, Business Bay, Dubai</p>
                                    <p className="text-xs text-slate-500 mt-1">Map Code: 57PF+6G Dubai</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="w-5 h-5 text-brand-gold mt-1" />
                                <div>
                                    <p className="font-semibold">Contact</p>
                                    <p className="text-sm text-slate-600">+971 50 256 6002</p>
                                    <p className="text-sm text-blue-600 hover:underline">partsfinder.ae</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Building2 className="w-5 h-5 text-brand-gold mt-1" />
                                <div>
                                    <p className="font-semibold">Offices</p>
                                    <p className="text-sm text-slate-600">UAE, Oman, Georgia</p>
                                    <div className="mt-2 bg-blue-50 text-blue-800 text-xs px-2 py-1 rounded inline-block font-medium">
                                        Expanding to Pakistan soon
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-brand-gold mt-1" />
                                <div>
                                    <p className="font-semibold">Stats</p>
                                    <p className="text-sm text-slate-600">30+ Employees</p>
                                    <p className="text-sm text-slate-600">Open 24 Hours</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="bg-slate-200 h-48 rounded-lg flex items-center justify-center text-slate-500 shadow-inner">
                        <div className="text-center">
                            <Globe className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Map View Placeholder</p>
                        </div>
                    </div>
                </div>

                {/* Right Section: Application Form */}
                <div className="lg:w-2/3">
                    <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-brand-blue">
                        <h2 className="text-2xl font-bold mb-6 text-brand-blue">Job Application</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                        placeholder="John Doe"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Father/Husband Name *</label>
                                    <input
                                        type="text"
                                        name="fatherName"
                                        value={formData.fatherName}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                        placeholder="Parent Name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">CNIC *</label>
                                    <input
                                        type="text"
                                        name="cnic"
                                        value={formData.cnic}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                        placeholder="12345-1234567-1"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Age *</label>
                                        <input
                                            type="number"
                                            name="age"
                                            value={formData.age}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                            placeholder="25"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Marital Status *</label>
                                        <select
                                            name="maritalStatus"
                                            value={formData.maritalStatus}
                                            onChange={handleInputChange}
                                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                            required
                                        >
                                            <option value="">Select</option>
                                            <option value="Single">Single</option>
                                            <option value="Married">Married</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                        placeholder="john@example.com"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone *</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                        placeholder="+971 50 000 0000"
                                        required
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Residential Address *</label>
                                    <textarea
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none"
                                        rows="3"
                                        placeholder="Full address"
                                        required
                                    ></textarea>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Passport Photo *</label>
                                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                                        <p className="text-sm text-slate-500">{files.photo ? files.photo.name : 'Click to upload image'}</p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleFileChange(e, 'photo')}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">CV (PDF/Doc) *</label>
                                    <div className="border-2 border-dashed border-slate-300 rounded-lg p-4 text-center hover:bg-slate-50 transition-colors cursor-pointer relative">
                                        <p className="text-sm text-slate-500">{files.cv ? files.cv.name : 'Click to upload document'}</p>
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx"
                                            onChange={(e) => handleFileChange(e, 'cv')}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-brand-gold hover:bg-yellow-600 text-brand-blue font-bold py-3 px-6 rounded shadow-md transition-colors transform hover:scale-[1.01] flex justify-center items-center gap-2"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : (
                                        'Submit Application'
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>

            <footer className="bg-slate-900 text-slate-400 py-6 text-center text-sm relative">
                <div className="container mx-auto px-4">
                    <p>&copy; 2024 Parts Finder UAE. All rights reserved.</p>
                    <Link to="/admin" className="absolute bottom-4 right-4 text-slate-800 hover:text-slate-700 transition-colors">
                        <Lock className="w-4 h-4" />
                    </Link>
                </div>
            </footer>
        </div>
    );
}
