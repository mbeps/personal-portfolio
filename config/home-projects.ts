import ProjectDatabaseKeys from "@/database/projects/project-database-keys";

/**
 * Projects shown in the home page in the projects section.
 * Only projects matching these slugs will be shown.
 * In other words, only these projects will be displayed on the home page.
 */
const displayedProjects: string[] = [
  ProjectDatabaseKeys.AiChatClient,
  ProjectDatabaseKeys.CarDealership,
  ProjectDatabaseKeys.AlignmentInLargeLanguageModels,
];

export default displayedProjects;
