import api from "./Axios";

const ContactInfo = {
    contact_phone: "+923182730947",
    contact_phone2: "+923010669666",
    contact_email: "taufiq369@gmail.com",
    contact_email2: "zaala1973@gmail.com",
    address: "Mandian,Abbottabad Khyber Pakhtoon Khwa",
    facebook: "https://facebook.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
}

const get_services = async () => {
    try {
        console.log('Fetching services from:', api.defaults.baseURL + 'services/');
        const result = await api.get("services/");
        console.log('Services API response:', result.data);
        return result.data.data || result.data;
    } catch (error) {
        console.error("Services API Error:", error.message);
        console.error("Full error:", error);
        return [];
    }
};

const get_projects = async () => {
    try {
        console.log('Fetching projects from:', api.defaults.baseURL + 'project/');
        const result = await api.get("project/");
        console.log('Projects API response:', result.data);
        return result.data.data || result.data;
    } catch (error) {
        console.error("Projects API Error:", error.message);
        console.error("Full error:", error);
        return [];
    }
};

const get_team_members = async () => {
    try {
        console.log('Fetching team members from:', api.defaults.baseURL + 'team-members/');
        const result = await api.get("team-members/");
        console.log('Team members API response:', result.data);
        return result.data.data || result.data;
    } catch (error) {
        console.error("Team Members API Error:", error.message);
        console.error("Full error:", error);
        return [];
    }
};

const get_ai_models = async () => {
    try {
        console.log('Fetching AI models from:', api.defaults.baseURL + 'ai_models/');
        const result = await api.get("ai_models/");
        console.log('AI models API response:', result.data);
        return result.data.data || result.data;
    } catch (error) {
        console.error("AI Models API Error:", error.message);
        console.error("Full error:", error);
        return [];
    }
};

export {ContactInfo, get_services, get_projects, get_team_members, get_ai_models}