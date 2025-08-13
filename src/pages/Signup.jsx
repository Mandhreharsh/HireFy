import React, { useState, useRef } from 'react';
import { ChevronLeft, Upload, X } from 'lucide-react';
import Gmail from "../images/gmail.png"
import Apple from "../images/apple.png"
import Logo from "../images/Logo.png"
import Footer from '../components/Footer';
import Hey from "../images/Hey.png"

const HireFyOnboarding = () => {
      const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);

 const [experienceForms, setExperienceForms] = useState([
    { id: 1, companyName: '', year: '', description: '' }
  ]);

  const addExperienceForm = () => {
    const newForm = {
      id: Date.now(),
      companyName: '',
      year: '',
      description: ''
    };
    setExperienceForms([...experienceForms, newForm]);
  };

  const removeExperienceForm = (id) => {
    if (experienceForms.length > 1) {
      setExperienceForms(experienceForms.filter(form => form.id !== id));
    }
  };

  const handleInputChange = (id, field, value) => {
    setExperienceForms(experienceForms.map(form => 
      form.id === id ? { ...form, [field]: value } : form
    ));
  };

  const handleSave = () => {
    const filledForms = experienceForms.filter(form => 
      form.companyName && form.year && form.description
    );
    console.log('Saved experiences:', filledForms);
    // You can add your save logic here
    alert(`Saved ${filledForms.length} experience(s)!`);
    
  }





    const [languages, setLanguages] = useState([
    { id: 1, name: 'English', level: 'Intermediate' },
    { id: 2, name: 'Spanish', level: 'Fluent' }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newLanguage, setNewLanguage] = useState({ name: '', level: 'My level is' });

  const handleBack1 = () => {
    console.log('Going back...');
  };

  const handleNext1 = () => {
    console.log('Languages saved:', languages);
    alert(`Saved ${languages.length} languages!`);
  };

  const addLanguage = () => {
    setShowAddForm(true);
  };

  const saveNewLanguage = () => {
    if (newLanguage.name && newLanguage.level !== 'My level is') {
      const languageEntry = {
        id: Date.now(),
        name: newLanguage.name,
        level: newLanguage.level
      };
      setLanguages([...languages, languageEntry]);
      setNewLanguage({ name: '', level: 'My level is' });
      setShowAddForm(false);
    }
  };

  const cancelAddLanguage = () => {
    setNewLanguage({ name: '', level: 'My level is' });
    setShowAddForm(false);
  };

  const removeLanguage = (id) => {
    setLanguages(languages.filter(lang => lang.id !== id));
  };

  const updateLanguageLevel = (id, level) => {
    setLanguages(languages.map(lang => 
      lang.id === id ? { ...lang, level } : lang
    ));
  };


//   const [formData, setFormData] = useState({
//     contactInfo: {
//       firstName: '',
//       lastName: '',
//       address: '',
//       city: 'Select City',
//       country: 'Select Country',
//       zipCode: '',
//       phone: '',
//       countryCode: '+1'
//     }
//   });


//   const handleBack = () => {
//     console.log('Going back...');
//   };

  const handleContactChange1 = (field, value) => {
    setFormData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: value
      }
    }));
  };

  const handlePhotoUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const profileData = {
      ...formData,
      profilePhoto: profilePhoto
    };
    
    console.log('Profile data saved:', profileData);
    
    // Show success message with all details
    const details = `
Profile Complete!

Name: ${formData.contactInfo.firstName} ${formData.contactInfo.lastName}
Address: ${formData.contactInfo.address}
City: ${formData.contactInfo.city}
Country: ${formData.contactInfo.country}
Zip Code: ${formData.contactInfo.zipCode}
Phone: ${formData.contactInfo.countryCode} ${formData.contactInfo.phone}
Photo: ${profilePhoto ? 'Uploaded' : 'Not uploaded'}
    `;
    
    alert(details);
  };

  const cities = [
    'Select City',
    'New York',
    'Los Angeles', 
    'Chicago',
    'Houston',
    'Phoenix',
    'Philadelphia',
    'San Antonio',
    'San Diego',
    'Dallas',
    'San Jose'
  ];

  const countries = [
    'Select Country',
    'United States',
    'Canada',
    'United Kingdom',
    'Australia',
    'Germany',
    'France',
    'Japan',
    'India',
    'Brazil',
    'Mexico'
  ];

  const countryCodes = [
    { code: '+1', flag: '🇺🇸', country: 'US' },
    { code: '+44', flag: '🇬🇧', country: 'UK' },
    { code: '+91', flag: '🇮🇳', country: 'IN' },
    { code: '+86', flag: '🇨🇳', country: 'CN' },
    { code: '+49', flag: '🇩🇪', country: 'DE' },
    { code: '+33', flag: '🇫🇷', country: 'FR' },
    { code: '+81', flag: '🇯🇵', country: 'JP' }
  ];









  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    email: 'xyz123@gmail.com',
    firstName: 'John',
    lastName: 'Doe',
    country: '',
    userType: 'freelancer',
    title: '',
    skills: ['Web design'],
    description: 'Passionate web developer skilled in creating clean, responsive, and user-friendly websites. Focused on performance, design, and functionality to bring ideas to life.',
    hourlyRate: '50.00',
    contactInfo: {
      firstName: 'John',
      lastName: 'Doe',
      address: '',
      city: 'eg. Calgary',
      country: 'eg.Canada',
      zipCode: '',
      phone: '9898763674'
    }
  });

  const handleNext = () => {
    if (currentStep < 10) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange1 = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleContactChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: value
      }
    }));
  };

  const addSkill = (skill) => {
    if (skill && !formData.skills.includes(skill) && formData.skills.length < 15) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const renderScreen = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
            <h1 className="text-2xl font-bold text-center mb-8 text-gray-800">Get your free account</h1>
            
            <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg mb-4 flex items-center justify-center">
              <div className="w-6 h-6 bg-white rounded mr-3 flex items-center justify-center">
                <img src={Gmail} alt="" />
              </div>
              Continue with gmail
            </button>
            
            <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg mb-4 flex items-center justify-center">
              <img className='mr-[10px]' src={Apple} alt="" />
              Continue with Apple ID
            </button>
            
            <div className="text-center text-gray-500 my-4">or</div>
            
            <input
              type="email"
              placeholder="Email address"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4"
              value={formData.email}
              onChange={(e) => handleInputChange1('email', e.target.value)}
            />
            
            <button 
              onClick={handleNext}
              className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Continue with Email
            </button>
            
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account? <a href="/login" className="text-red-500 cursor-pointer">Log in</a>
            </p>
          </div>
        );

      case 1:
        return (
          <div className="w-full max-w-md mx-auto bg-white rounded-lg p-8 shadow-lg">
            <h1 className="text-2xl font-bold text-center mb-2 text-gray-800">Complete your free account setup</h1>
            
            <div className="flex items-center justify-center mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-3">
                J
              </div>
              <span className="text-gray-600">{formData.email}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 rounded-lg px-4 py-3"
                value={formData.firstName}
                onChange={(e) => handleInputChange1('firstName', e.target.value)}
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border border-gray-300 rounded-lg px-4 py-3"
                value={formData.lastName}
                onChange={(e) => handleInputChange1('lastName', e.target.value)}
              />
            </div>
            
            <select className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6">
              <option>Choose your country</option>
              <option>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
            </select>
            
            <div className="mb-6">
              <p className="text-gray-700 mb-4">I am a :</p>
              <div className="flex gap-4">
                <button 
                  className={`px-6 py-2 rounded-lg ${formData.userType === 'freelancer' ? 'bg-red-100 text-red-600 border border-red-300' : 'bg-gray-100 text-gray-600'}`}
                  onClick={() => handleInputChange1('userType', 'freelancer')}
                >
                  Freelancer
                </button>
                <button 
                  className={`px-6 py-2 rounded-lg ${formData.userType === 'client' ? 'bg-red-100 text-red-600 border border-red-300' : 'bg-gray-100 text-gray-600'}`}
                  onClick={() => handleInputChange1('userType', 'client')}
                >
                  Client
                </button>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="flex items-center mb-2">
                <input type="checkbox" className="mr-3 accent-red-500" defaultChecked />
                <span className="text-sm text-gray-600">Yes! Send me genuinely useful emails every now and then to help me get the most out of Upwork.</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 accent-red-500" defaultChecked />
                <span className="text-sm text-gray-600">Yes, I understand and agree to the <span className="text-red-500">HireFy Terms of Service</span>, including the <span className="text-red-500">User Agreement and Privacy Policy</span>.</span>
              </label>
            </div>
            
            <button 
              onClick={handleNext}
              className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Create My Account
            </button>
          </div>
        );

      case 2:
        return (
          <div className="w-full max-w-md mx-auto bg-white rounded-lg p-8 shadow-lg text-center">
            <div className="mb-6">
              <div className="flex justify-center mb-4">
               <img src={Hey} alt="" />
              </div>
            </div>
            
            <h1 className="text-2xl font-bold mb-2 text-gray-800">Hey {formData.firstName}. Ready for your next big opportunity?</h1>
            
            <div className="space-y-4 mt-[30px] mb-8 text-gray-600">
              <p>Build a profile to show the world what you can do</p>
              <div className='bg-gray-300 h-[2px] w-[390px]'></div>
              <p>Apply on jobs posted from clients, around the world</p>
               <div className='bg-gray-300 h-[2px] w-[390px]'></div>
              <p>Get paid safely and know we're here to help</p>
            </div>
            
            <button 
              onClick={handleNext}
              className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Create Your Profile
            </button>
          </div>
        );

      case 3:
        return (
          <div className="w-full min-w-2xl max-w-md mx-auto bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <button onClick={handleBack} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                J
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
              <div className="ml-auto text-sm text-gray-500">1/8</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
              <div className="bg-red-500 h-1 rounded-full" style={{width: '12.5%'}}></div>
            </div>
            
            <h1 className="text-[26px] font-semibold mb-2 text-gray-800">First, add a title to tell the world what you do.</h1>
            <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.</p>
            
            <input
              type="text"
              placeholder="Example: Web developer | Web & Mobile"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-8"
              value={formData.title}
              onChange={(e) => handleInputChange1('title', e.target.value)}
            />
            
          <div className='w-full flex items-center justify-center'>
              <button 
              onClick={handleNext}
              className="min-w-sm bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Next
            </button>
          </div>
          </div>
        );

      case 4:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <button onClick={handleBack} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                J
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
              <div className="ml-auto text-sm text-gray-500">2/8</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
              <div className="bg-red-500 h-1 rounded-full" style={{width: '25%'}}></div>
            </div>
            
            <h1 className="text-2xl font-semibold mb-2 text-gray-800">Add work your experiences.</h1>
            <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.</p>
            
            <button onClick={addExperienceForm} className="w-full border-2 border-dashed border-red-300 text-red-500 py-4 px-4 rounded-lg mb-4 hover:bg-red-50">
              + Add Experience
            </button>



            {/* Experience Forms */}
      <div className="space-y-6">
        {experienceForms.map((form, index) => (
          <div key={form.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-800">
                Experience {index + 1}
              </h3>
              {experienceForms.length > 1 && (
                <button
                  onClick={() => removeExperienceForm(form.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Remove this experience"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-4">
              {/* Company Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Company Name
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => handleInputChange(form.id, 'companyName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter company name"
                />
              </div>

              {/* Year Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <input
                  type="text"
                  value={form.year}
                  onChange={(e) => handleInputChange(form.id, 'year', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="e.g., 2020-2024 or 2023"
                />
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => handleInputChange(form.id, 'description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-vertical"
                  placeholder="Job title, responsibilities, achievements, or other relevant details"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

            
            <label className="flex items-center mb-8">
              <input type="checkbox" className="mr-3" />
              <span className="text-gray-600">No experience yet.</span>
            </label>

      {/* Save Button */}
      <div className="mt-6">
        <button
          onClick={handleSave}
          className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
        >
          Save All Experiences
        </button>
      </div>



            
            <button 
              onClick={handleNext}
              className="w-full mt-[20px] bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Next
            </button>
          </div>
        );

      case 5:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <button onClick={handleBack} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                J
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
              <div className="ml-auto text-sm text-gray-500">3/8</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
              <div className="bg-red-500 h-1 rounded-full" style={{width: '37.5%'}}></div>
            </div>
            
            <h1 className="text-2xl font-semibold mb-2 text-gray-800">Let us know about your education.</h1>
            <p className="text-gray-600 mb-6">Example : Bachelor's in Computer Science</p>
            
            <button onClick={addExperienceForm} className="w-full border-2 border-dashed border-red-300 text-red-500 py-4 px-4 rounded-lg mb-8 hover:bg-red-50">
              + Add Education
            </button>





             {/* Experience Forms */}
      <div className="space-y-6">
        {experienceForms.map((form, index) => (
          <div key={form.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-800">
                Education {index + 1}
              </h3>
              {experienceForms.length > 1 && (
                <button
                  onClick={() => removeExperienceForm(form.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                  title="Remove this experience"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-4">
              {/* Company Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Institute Name
                </label>
                <input
                  type="text"
                  value={form.companyName}
                  onChange={(e) => handleInputChange(form.id, 'companyName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="Enter company name"
                />
              </div>

              {/* Year Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Year
                </label>
                <input
                  type="text"
                  value={form.year}
                  onChange={(e) => handleInputChange(form.id, 'year', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  placeholder="e.g., 2020-2024 or 2023"
                />
              </div>

              {/* Description Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => handleInputChange(form.id, 'description', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 resize-vertical"
                  placeholder="Job title, responsibilities, achievements, or other relevant details"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="mt-6">
        <button
          onClick={handleSave}
          className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
        >
          Save All Educations
        </button>
      </div>






            
            <button 
              onClick={handleNext}
              className="w-full mt-[20px] bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Next
            </button>
          </div>
        );

      case 6:
       return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
      <div className="flex items-center mb-6">
        <button onClick={handleBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
          J
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
        <div className="ml-auto text-sm text-gray-500">4/8</div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
        <div className="bg-red-500 h-1 rounded-full" style={{width: '50%'}}></div>
      </div>
      
      <h1 className="text-2xl font-semibold mb-2 text-gray-800">Add languages.</h1>
      <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.</p>
      
      <button 
        onClick={addLanguage}
        className="w-full border-2 border-dashed border-red-300 text-red-500 py-2 px-4 rounded-lg mb-6 hover:bg-red-50"
      >
        + Add language
      </button>

      {/* Add Language Form */}
      {showAddForm && (
        <div className="border border-gray-300 rounded-lg p-4 mb-4 bg-gray-50">
          <div className="space-y-3">
            <input
              type="text"
              value={newLanguage.name}
              onChange={(e) => setNewLanguage({ ...newLanguage, name: e.target.value })}
              placeholder="Enter language name"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            />
            <select 
              value={newLanguage.level}
              onChange={(e) => setNewLanguage({ ...newLanguage, level: e.target.value })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            >
              <option>My level is</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Fluent</option>
              <option>Native</option>
            </select>
            <div className="flex gap-2">
              <button
                onClick={saveNewLanguage}
                className="flex-1 bg-red-500 text-white py-2 px-3 rounded text-sm hover:bg-red-600"
              >
                Add
              </button>
              <button
                onClick={cancelAddLanguage}
                className="flex-1 bg-gray-500 text-white py-2 px-3 rounded text-sm hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="space-y-4 mb-8">
        {languages.map((language) => (
          <div key={language.id} className="flex items-center gap-4">
            <span className="text-gray-700 font-medium min-w-0 flex-1">{language.name}</span>
            <select 
              value={language.level}
              onChange={(e) => updateLanguageLevel(language.id, e.target.value)}
              className="border border-gray-300 rounded px-3 py-2 text-sm min-w-0 flex-1"
            >
              <option>My level is</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Fluent</option>
              <option>Native</option>
            </select>
            <button 
              onClick={() => removeLanguage(language.id)}
              className="text-gray-400 hover:text-red-500"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
      
      <button
        onClick={handleNext1}
        className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
      >
        Save 
      </button>


       <button
        onClick={handleNext}
        className="w-full mt-[20px] bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
      >
        Next 
      </button>
    </div>
  );


      case 7:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <button onClick={handleBack} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                J
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
              <div className="ml-auto text-sm text-gray-500">5/8</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
              <div className="bg-red-500 h-1 rounded-full" style={{width: '62.5%'}}></div>
            </div>
            
            <h1 className="text-2xl font-semibold mb-2 text-gray-800">Add your skills.</h1>
            <p className="text-gray-600 mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.</p>
            
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Your skills</label>
              <div className="border border-gray-300 rounded-lg p-3 min-h-[50px] flex flex-wrap gap-2 items-center">
                {formData.skills.map((skill, index) => (
                  <span key={index} className="bg-red-500 text-white px-3 py-1 rounded-full text-sm flex items-center">
                    {skill}
                    <button 
                      onClick={() => removeSkill(skill)}
                      className="ml-2 hover:text-red-200"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  className="border-none outline-none flex-1 min-w-[100px]"
                  placeholder="Type a skill..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addSkill(e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
              <div className="text-right text-sm text-gray-500 mt-1">Max 15 skills</div>
            </div>
            
            <button 
              onClick={handleNext}
              className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Next
            </button>
          </div>
        );

      case 8:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
            <div className="flex items-center mb-6">
              <button onClick={handleBack} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                J
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
              <div className="ml-auto text-sm text-gray-500">6/8</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
              <div className="bg-red-500 h-1 rounded-full" style={{width: '75%'}}></div>
            </div>
            
            <h1 className="text-2xl font-semibold mb-2 text-gray-800">Add Profile Description.</h1>
            <p className="text-gray-600 mb-6">Write a short description about your skills and expertise.</p>
            
            <div className="mb-8">
              <label className="block text-gray-700 font-medium mb-2">Profile Description</label>
              <textarea
                className="w-full border border-gray-300 rounded-lg px-4 py-3 h-32 resize-none"
                placeholder="Passionate web developer skilled in creating clean, responsive, and user-friendly websites. Focused on performance, design, and functionality to bring ideas to life."
                value={formData.description}
                onChange={(e) => handleInputChange1('description', e.target.value)}
              />
              <div className="text-right text-sm text-gray-500 mt-1">500 characters</div>
            </div>
            
            <button 
              onClick={handleNext}
              className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Next
            </button>
          </div>
        );

      case 9:
        return (
          <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg border-2 border-blue-400">
            <div className="flex items-center mb-6">
              <button onClick={handleBack} className="mr-4">
                <ChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
                J
              </div>
              <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
              <div className="ml-auto text-sm text-gray-500">7/8</div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
              <div className="bg-red-500 h-1 rounded-full" style={{width: '87.5%'}}></div>
            </div>
            
            <h1 className="text-2xl font-semibold mb-2 text-gray-800">Add Hourly Rate</h1>
            <p className="text-gray-600 mb-6">Enter your hourly rate in USD</p>
            
            <div className="mb-8">
              <label className="block text-gray-700 font-medium mb-2">Hourly Rate</label>
              <div className="flex items-center border border-gray-300 rounded-lg">
                <span className="px-4 py-3 text-gray-700">$</span>
                <input
                  type="number"
                  className="flex-1 py-3 px-2 border-none outline-none"
                  value={formData.hourlyRate}
                  onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
                />
                <span className="px-4 py-3 text-gray-500">/hr</span>
              </div>
            </div>
            
            <button 
              onClick={handleNext}
              className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600"
            >
              Next
            </button>
          </div>
        );

      case 10:
        return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-lg p-8 shadow-lg">
      <div className="flex items-center mb-6">
        <button onClick={handleBack} className="mr-4">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold mr-4">
          J
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Create profile</h2>
        <div className="ml-auto text-sm text-gray-500">8/8</div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-1 mb-6">
        <div className="bg-red-500 h-1 rounded-full" style={{width: '100%'}}></div>
      </div>
      
      <h1 className="text-2xl font-semibold mb-2 text-gray-800">Add contact information.</h1>
      <p className="text-gray-600 mb-6">Please provide your full contact information below so clients can reach you easily.</p>
      
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
            {photoPreview ? (
              <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-600 text-2xl">👤</span>
            )}
          </div>
          <button 
            onClick={handlePhotoUpload}
            className=" text-red-500 ml-[-10px] mt-[20px] text-sm flex items-center hover:text-red-600"
          >
            <Upload className="w-4 h-4 mr-1" />
            Upload photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-gray-700 text-sm mb-1">First Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            value={formData.contactInfo.firstName}
            onChange={(e) => handleContactChange('firstName', e.target.value)}
            placeholder="Enter first name"
          />
        </div>
        <div>
          <label className="block text-gray-700 text-sm mb-1">Last Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            value={formData.contactInfo.lastName}
            onChange={(e) => handleContactChange('lastName', e.target.value)}
            placeholder="Enter last name"
          />
        </div>
      </div>
      
      <div className="mb-4">
        <label className="block text-gray-700 text-sm mb-1">Address*</label>
        <input
          type="text"
          placeholder="Enter your full address"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          value={formData.contactInfo.address}
          onChange={(e) => handleContactChange('address', e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-gray-700 text-sm mb-1">City Name*</label>
          <select 
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            value={formData.contactInfo.city}
            onChange={(e) => handleContactChange('city', e.target.value)}
          >
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gray-700 text-sm mb-1">Country*</label>
          <select 
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            value={formData.contactInfo.country}
            onChange={(e) => handleContactChange('country', e.target.value)}
          >
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-gray-700 text-sm mb-1">Zip code/ Pincode</label>
          <input
            type="text"
            placeholder="Enter postal code"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
            value={formData.contactInfo.zipCode}
            onChange={(e) => handleContactChange('zipCode', e.target.value)}
          />
        </div>
        <div>
          <label className="block text-gray-700 text-sm mb-1">Phone number</label>
          <div className="flex">
            <select 
              className="border border-gray-300 rounded-l-lg px-2 py-2 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              value={formData.contactInfo.countryCode}
              onChange={(e) => handleContactChange('countryCode', e.target.value)}
            >
              {countryCodes.map(country => (
                <option key={country.code} value={country.code}>
                  {country.flag} {country.code}
                </option>
              ))}
            </select>
            <input
              type="tel"
              className="flex-1 border-t border-b border-r border-gray-300 rounded-r-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
              value={formData.contactInfo.phone}
              onChange={(e) => handleContactChange('phone', e.target.value)}
              placeholder="Enter phone number"
            />
          </div>
        </div>
      </div>
      
      <button 
        onClick={handleSubmit}
        className="w-full bg-red-500 text-white py-3 px-4 rounded-lg hover:bg-red-600 transition-colors duration-200"
      >
        Complete Profile
      </button>
    </div>
  );


      default:
        return null;
    }
  };

 return (
  <div className="min-h-screen bg-gray-100 p-4 relative">
    {/* Logo at top-left */}
    <div className="absolute top-7 left-7">
      <img src={Logo} alt="Logo" className="w-[136px] h-[40px] rounded-xl" />
    </div>

    {/* Main content centered */}
    <div className="w-full max-w-6xl mt-[60px] mx-auto pt-16">
      {renderScreen()}
    </div>

    <div className='mt-[90px] ml-[-15px]'>
      <Footer/>
    </div>
    
  </div>
);

};

export default HireFyOnboarding;