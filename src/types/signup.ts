// signup
export type UserRole = "attendee" | "organizer";

export interface Signup {
     name: string;
     email: string;
     password: string;
     role: UserRole;
}

