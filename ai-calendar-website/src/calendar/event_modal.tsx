import Modal from 'react-modal';
import type { EventDate } from '../types/event';
import '../calendar/calendar.css';

if (typeof window !== 'undefined') {
    Modal.setAppElement('#root');
}

interface ModalParams {
    isOpen: boolean,
    event: EventDate,
    onClose: () => void,
    onChange: (updated :EventDate) => void,
    onSave: (event: EventDate) => void | Promise<void>,
    onDelete?: () => void
}

// onSave, for AI event, needs to be promise since it must add
// to the supabase

export default function EventModal({
    isOpen,
    event,
    onClose,
    onChange,
    onSave,
    onDelete
}: ModalParams) {
    // onChange update function
    const update = (field: keyof EventDate, value: string) =>
        onChange({ ...event, [field]: value });

    // define the header
    const header = event.id ? "Edit Event": "Add New Event";
    
    return(
    <Modal
    isOpen={isOpen}
    onRequestClose={onClose}
    contentLabel={header}
    shouldCloseOnOverlayClick={true}
    shouldCloseOnEsc={true}
    overlayClassName="modal-overlay"
    className="modal-content"
    >
        <div className="modal-header">
            <h2 className='title'>{header}</h2>
            <button className="modal-close-button" onClick={onClose}>x</button>
        </div>
        <div className="modal-body">
            <div className="modal-group">
                        <label>Event Title <span className="red-star">*</span></label>
                        <input type="text" value={event.title} 
                        onChange={(e) => update("title", e.target.value)}
                        placeholder="Meeting with the team"
                        />
                    </div>

                    <div className="modal-group">
                        <label>Start Time <span className="red-star">*</span></label>
                        <input type="datetime-local"
                        value={event.start_time}
                        onChange={(e) => update('start_time', e.target.value)}
                        />
                    </div>

                    <div className="modal-group">
                        <label>End Time <span className="red-star">*</span></label>
                        <input type="datetime-local"
                        value={event.end_time}
                        onChange={(e) => update('end_time', e.target.value)}
                        />
                    </div>

                <div className="modal-group">
                    <label>Location</label>
                    <input type="text"
                    value={event.location}
                    onChange={(e) => update('location', e.target.value)}
                    placeholder='Address or Zoom link'
                    />
                </div>
                <div className='modal-group'>
                     <label>Description</label>
                     <textarea value={event.description}
                     onChange={(e) => update('description', e.target.value)}
                     placeholder="Additional details..."
                     />
                </div>
        </div>
        <div className="modal-footer">
            <button className="save-button" onClick={() => onSave(event)}>Save</button>
            {event.id && (
                <button onClick={onDelete}>Delete</button>
            )}
        </div>
    </Modal>
    )
}