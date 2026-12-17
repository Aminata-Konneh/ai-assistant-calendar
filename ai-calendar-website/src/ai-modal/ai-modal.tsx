import { X } from 'lucide-react';
import { useState } from 'react';
import './ai-modal.css';
import AI_Email_Scanner from '../components/ai-email-scanner';
import { ChevronLeft } from "lucide-react";

function AI_assistant() {
    const [showPanel, setShowPanel] = useState(false);
    const [activeTab, setActiveTab] = useState<'' | 'scanner' | 'chat'>('');
    const [showTab, setShowTab] = useState(false);

    const openPanel = () => {
        setShowPanel(true);
    }

    const closePanel = () => {
        setShowPanel(false);
    }

    return (
        <div>
            <button className="assistant-button" onClick={openPanel}>
                <label className="assistant-label">AI Assistant</label>
            </button>
            
            {showPanel && 
            <div className="panel-overlay">
                <div className="panel">
                    <div className="panel-header">
                        <h1 className="panel-header-label">Email Scanner</h1>
                        <button className='panel-close-button' onClick={closePanel}>
                            <ChevronLeft />
                        </button>
                    </div>
                    
                    {/* Content */}
                    <AI_Email_Scanner 
                    />
                    
                </div>
            </div>
            }
        </div>
        
    )
}
export default AI_assistant;
