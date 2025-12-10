"use client"
import React, { useState, useEffect } from 'react'
import LogoTitle from './_component/LogoTitle'
import { Button } from '@/components/ui/button'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import LogoDesc from './_component/LogoDesc'
import LogoColorPallete from './_component/LogoPallete'
import LogoDesigns from './_component/LogoDesigns'
import LogoIdea from './_component/LogoIdea'
import PricingModel from './_component/PricingModel'
import { useRouter } from 'next/navigation'
import LogoGenerator from "../create/_component/LogoIdea"; 


function CreateLogo() {
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({});
    const onHandleInputChange = (field, value) => {
        console.log(`Updating formData.${field}:`, value);
        setFormData(prev => {
            const updated = {
            ...prev,
            [field]:value
            };
            console.log('Updated formData:', updated);
            return updated;
        })
    }

    // Log formData changes for debugging
    useEffect(() => {
        console.log('FormData changed:', formData);
        console.log('Current step:', step);
        console.log('Design in formData:', formData.design);
    }, [formData, step]);

    const handleGenerateLogo = () => {
        console.log('FormData before validation:', formData);
        console.log('FormData structure:', {
            title: formData.title,
            desc: formData.desc,
            palette: formData.palette,
            design: formData.design,
            designType: typeof formData.design,
            designIsObject: formData.design && typeof formData.design === 'object',
            designKeys: formData.design ? Object.keys(formData.design) : null
        });
        
        if (!formData.title) {
            alert('Please enter a logo title');
            return;
        }
        if (!formData.desc) {
            alert('Please enter a logo description');
            return;
        }
        if (!formData.palette) {
            alert('Please select a color palette');
            return;
        }
        if (!formData.design) {
            alert('Please select a design style');
            return;
        }
        
        // Double check design is a valid object
        if (!formData.design || typeof formData.design !== 'object' || !formData.design.title) {
            alert('Please select a design style. The design selection seems invalid.');
            console.error('Invalid design object:', formData.design);
            return;
        }
        
        console.log('All validations passed, saving formData:', formData);
        console.log('Design object being saved:', formData.design);
        localStorage.setItem('formData', JSON.stringify(formData));
        
        // Verify what was saved
        const saved = localStorage.getItem('formData');
        const parsed = JSON.parse(saved);
        console.log('Verified saved formData:', parsed);
        console.log('Saved design:', parsed.design);
        
        // Force a hard navigation to ensure fresh state on the generation page
        // This resolves the issue where the API call might hang on client-side transition
        window.location.href = '/generate-logo?type=free';
    }
  return (
    <div className="mt-28 p-10 border rounded-xl 2xl:mx-72">
      {step == 1 ? (
        <LogoTitle
          onHandleInputChange={(v) => onHandleInputChange("title", v)}
          formData={formData}
        ></LogoTitle>
      ) : step == 2 ? (
        <LogoDesc
          onHandleInputChange={(v) => onHandleInputChange("desc", v)}
          formData={formData}
        ></LogoDesc>
      ) : step == 3 ? (
        <LogoColorPallete
          onHandleInputChange={(v) => onHandleInputChange("palette", v)}
          formData={formData}
        ></LogoColorPallete>
      ) : step == 4 ? (
        <LogoDesigns
          onHandleInputChange={(v) => onHandleInputChange("design", v)}
          formData={formData}
        ></LogoDesigns>
      ) : step == 5 ? (
        <LogoIdea
          onHandleInputChange={(v) => onHandleInputChange("idea", v)}
          formData={formData}
        ></LogoIdea>
      ) : step == 6 ? (
        <PricingModel
          formData={formData}
          onHandleInputChange={(v) => onHandleInputChange("pricing", v)}
        ></PricingModel>
      ) : null}

      <div className="flex items-center justify-between mt-10">
        {step != 1 && (
          <Button variant="outline" onClick={() => setStep(step - 1)}>
            <ArrowLeft />
            Previous
          </Button>
        )}
        {step < 6 ? (
          <Button onClick={() => {
            // Validate before proceeding to next step
            if (step === 1 && !formData.title) {
              alert('Please enter a logo title');
              return;
            }
            if (step === 2 && !formData.desc) {
              alert('Please enter a logo description');
              return;
            }
            if (step === 3 && !formData.palette) {
              alert('Please select a color palette');
              return;
            }
            if (step === 4 && !formData.design) {
              alert('Please select a design style');
              return;
            }
            setStep(step + 1);
          }}>
            <ArrowRight />
            Continue
          </Button>
        ) : (
          <Button onClick={handleGenerateLogo} className="bg-green-600 hover:bg-green-700">
            Generate Logo
          </Button>
        )}
      </div>
    </div>
  );
}

export default CreateLogo