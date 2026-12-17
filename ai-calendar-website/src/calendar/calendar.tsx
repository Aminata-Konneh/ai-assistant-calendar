/* Creates an CalendarEvents Component*/
import { useState, useEffect } from 'react';
import { db } from '../database/db';
import FullCalendar from '@fullcalendar/react'
import interactionPlugin from '@fullcalendar/interaction'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import './calendar.css';
import type {CalendarEvents, EventDate} from '../types/event';
// import { emptyEvent } from '../types/event';
import Modal from 'react-modal';
import EventModal from './event_modal';

if (typeof window !== 'undefined') {
    Modal.setAppElement('#root');
}


function Calendar() {
        // Will store all the events within the calendar events table
        const [events, setEvents] = useState<CalendarEvents[]>([]);
        const [loading, setIsLoading] = useState(true);
        // Will store the new event (from adding/editing an event)
        const [newEvent, setNewEvent] = useState<EventDate>({
            id: undefined,
            title: '',
            start_time: '',
            end_time: '',
            location: '',
            description: ''
        });
        const [showModal, setShowModal] = useState(false);


        // will fetch all the calendar events and store in 'setEvents' list
        const fetchCalEvents = async () => {
        const {data, error} = await db
            .from('cal_events')
            .select('*')
            .order('start_time', {ascending: true});
        if (error) {
            console.error('Error fetching the calendar events', error);
        } 
        else if (data) { 
            const formattedEvents = data.map((event: any) => ({
                id: event.id,
                title: event.title,
                start: event.start_time,
                end: event.end_time,
                location: event.location,
                description: event.description
        }));
            setEvents(formattedEvents);
        }
            setIsLoading(false);
        };

        //Will fetch the calender events  
        useEffect(() => {
            fetchCalEvents();
        }, []);

        //When a user clicks to create a new event (needed for dateClick)
        const newEventClick = (event: any) => {
            setNewEvent({
                id: undefined,
                title: '',
                start_time: event.dateStr,
                end_time: event.dateStr,
                location: '',
                description: ''
            });
            setShowModal(true);
        }


        // When a user clicks on an event (to edit; needed for eventClick)
        const editEventClick = (id: string) => {
            console.log('Clicked Event', id)
            // finds event that was clicked
            const cur = events.find(eve => String(eve.id) === String(id))
            console.log('Found:', cur);

            //updates the new event
            if (cur) {
                setNewEvent({
                    id: cur.id || undefined,
                    title: cur.title,
                    start_time: cur.start,
                    end_time: cur.end || cur.start,
                    location: cur.location || '',
                    description: cur.description || ''
                });
                setShowModal(true);
            }
        } 

        //insert new event into the database, then call fetchCalEvents
        const updateEvents = async () => {
            //Required: the event title
            if (!newEvent.title) {
                alert('Please enter an event title')
                return;
            }
            //obtain new event
            const newEventData = {
                title: newEvent.title,
                start_time: newEvent.start_time,
                end_time: newEvent.end_time,
                location: newEvent.location,
                description: newEvent.description
            }
            if (newEvent.id) {
                //Insert into Supabase database
                const { error } = await db
                    .from('cal_events')
                    .update(newEventData)
                    .eq('id', newEvent.id);

                if (error) {
                    console.error('Error saving new event', error);
                }else {
                    setShowModal(false);
                    fetchCalEvents();
                }
            }else {
                const { error } = await db
                    .from('cal_events')
                    .insert([newEventData]);
                if (error) {
                    alert('Failed to save event');
                    console.log(newEventData)
                }
                else {
                    setShowModal(false);
                    fetchCalEvents();
                }
            }
        }

    const deleteEvent = async () => {
        if (!newEvent.id) return; //event doesn't exist

        const { error } = await db
            .from('cal_events')
            .delete()
            .eq('id', newEvent.id)
        if (error) {
            alert('Failed to delete event');
        }else {
            setShowModal(false);
            fetchCalEvents();
        }
    };

    if (loading) {
        return <div>Loading Calendar...</div>
    }
    const closeModal = () => {
        setShowModal(false);
    }

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <h1>AI Calendar Assistant</h1>
                <button className="add-event-button"
                    onClick={() => {
                        setNewEvent({
                            id: undefined,
                            title: '',
                            start_time: new Date().toISOString(),
                            end_time: new Date().toISOString(),
                            location: '',
                            description: ''
                        });
                        setShowModal(true);
                    }}
                >
                    + Add New Event
                </button>
            </div>
            {/* @ts-ignore - confusion with FullCalendar props */}
            <FullCalendar
                plugins={[interactionPlugin, dayGridPlugin, timeGridPlugin]}
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth, timeGridWeek, timeGridDay'
                }}
                editable={true}
                selectable={true}
                events={events}
                dateClick={newEventClick}
                eventClick={(info) => editEventClick(info.event.id)}
                eventDisplay="block"
            />
            {/* React Modal */}
            <EventModal
                isOpen={showModal}
                event={newEvent}
                onClose={closeModal}
                onChange={setNewEvent}
                onSave={updateEvents}
                onDelete={deleteEvent}
            />

            
    </div>
    )
}

export default Calendar;