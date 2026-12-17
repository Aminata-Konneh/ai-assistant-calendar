
export interface CalendarEvents {
	id?:string;
	title: string;
	start: string;
	end?: string;
	location?: string;
	description?: string;
}

export interface EventDate {
    id?: string;
    title: string;
    start_time: string;
    end_time: string;
    location: string;
    description: string;
}

export const emptyEvent: EventDate = {
  title: "",
  start_time: "",
  end_time: "",
  location: "",
  description: "",
};