# Requirements Document

## Introduction

The Study Assistant is a proof-of-concept web application built with Next.js (App Router) that helps students stay focused during study sessions. The application provides a subject scheduler with a countdown timer, acceptable website tracking, study tips, an achievements system, and a study history page. The application uses a "The Matrix" inspired black and green color theme. All data is mock/in-memory for this POC — no backend or database is required. No unit tests or property-based tests are included.

## Glossary

- **Study_Assistant**: The overall Next.js web application that provides study session management features.
- **Session_Form**: The form component on the Landing Page where students configure a new study session by entering a subject, acceptable websites, and a time duration.
- **Landing_Page**: The root page (`/`) of the application containing the Session Form and serving as the entry point.
- **Study_Session_View**: The active view displayed after a session is started, showing the countdown timer, study tips, and acceptable websites for the current session.
- **Timer**: The countdown component that tracks remaining time for a study session and triggers reminders.
- **Reminder**: A visual notification displayed to the student when the Timer is approaching the end of the session duration.
- **Study_History_Page**: The second page (`/history`) that displays a list of past study sessions from mock data.
- **Achievements_System**: The component that tracks and displays milestone-based achievements earned by the student.
- **Achievement**: A specific milestone reward (e.g., badge or label) unlocked when a student meets a defined criterion.
- **Study_Tip**: A short piece of study advice displayed to the student at the beginning of each study session.
- **Mock_Data_Store**: An in-memory JavaScript module that provides pre-populated mock data for study history, achievements, and study tips.
- **Matrix_Theme**: The black and green "The Matrix" inspired color scheme applied across the entire application.

## Requirements

### Requirement 1: Landing Page with Session Form

**User Story:** As a student, I want to see a landing page with a session configuration form, so that I can quickly set up and start a study session.

#### Acceptance Criteria

1. WHEN the student navigates to the root URL, THE Landing_Page SHALL display the Session_Form.
2. THE Session_Form SHALL provide an input field for the class subject name.
3. THE Session_Form SHALL provide an input area where the student can list acceptable websites for the session.
4. THE Session_Form SHALL provide an input field for the study duration in minutes.
5. WHEN the student submits the Session_Form with a subject, at least one acceptable website, and a duration greater than zero, THE Study_Assistant SHALL start a new study session and display the Study_Session_View.
6. IF the student submits the Session_Form with missing or invalid fields, THEN THE Session_Form SHALL display a descriptive validation message indicating which fields need correction.

### Requirement 2: Study Session Timer with Reminder

**User Story:** As a student, I want a visible countdown timer during my study session with a reminder near the end, so that I can manage my time without constantly checking the clock.

#### Acceptance Criteria

1. WHEN a study session starts, THE Timer SHALL begin counting down from the configured duration.
2. WHILE a study session is active, THE Timer SHALL display the remaining time in minutes and seconds.
3. WHEN the Timer reaches 20% of the original duration remaining, THE Study_Assistant SHALL display a Reminder notification informing the student that the session is ending soon.
4. WHEN the Timer reaches zero, THE Study_Assistant SHALL display a notification that the session is complete.
5. WHILE a study session is active, THE Study_Session_View SHALL display the subject name and the list of acceptable websites for the current session.

### Requirement 3: Study Tips at Session Start

**User Story:** As a student, I want to see a study tip when I begin a session, so that I can apply effective study techniques.

#### Acceptance Criteria

1. WHEN a study session starts, THE Study_Assistant SHALL display a Study_Tip to the student.
2. THE Study_Assistant SHALL select the Study_Tip from the Mock_Data_Store.
3. THE Study_Tip SHALL remain visible on the Study_Session_View for the student to reference during the session.

### Requirement 4: Study History Page

**User Story:** As a student, I want to view my past study sessions, so that I can track my study habits over time.

#### Acceptance Criteria

1. WHEN the student navigates to the history URL, THE Study_History_Page SHALL display a list of past study sessions from the Mock_Data_Store.
2. THE Study_History_Page SHALL display the subject, duration, and date for each past session.
3. THE Study_History_Page SHALL display sessions in reverse chronological order (most recent first).

### Requirement 5: Achievements System

**User Story:** As a student, I want to earn achievements for study milestones, so that I feel motivated to maintain consistent study habits.

#### Acceptance Criteria

1. THE Achievements_System SHALL define at least five distinct Achievement milestones based on study activity (e.g., first session completed, total sessions count, total study time).
2. THE Achievements_System SHALL display all available achievements with a visual distinction between earned and unearned achievements.
3. THE Achievements_System SHALL load achievement progress from the Mock_Data_Store.
4. WHEN the student views the achievements, THE Achievements_System SHALL display the name, description, and earned status for each Achievement.

### Requirement 6: Matrix Theme

**User Story:** As a student, I want the application to have a "The Matrix" black and green color theme, so that the interface feels immersive and distinctive.

#### Acceptance Criteria

1. THE Matrix_Theme SHALL use a black background as the primary background color across all pages.
2. THE Matrix_Theme SHALL use green as the primary accent and text color, evoking "The Matrix" aesthetic.
3. THE Matrix_Theme SHALL be applied consistently to the Landing_Page, Study_Session_View, Study_History_Page, and Achievements_System.
4. THE Matrix_Theme SHALL ensure sufficient contrast between text and background for readability.

### Requirement 7: Navigation

**User Story:** As a student, I want to navigate between the landing page and the study history page, so that I can easily access all features of the application.

#### Acceptance Criteria

1. THE Study_Assistant SHALL provide a navigation element visible on all pages with links to the Landing_Page and the Study_History_Page.
2. WHEN the student clicks a navigation link, THE Study_Assistant SHALL navigate to the corresponding page without a full page reload.

### Requirement 8: Mock Data

**User Story:** As a developer, I want all data to come from an in-memory mock data store, so that the POC functions without a backend or database.

#### Acceptance Criteria

1. THE Mock_Data_Store SHALL provide pre-populated study history entries containing subject, duration, and date fields.
2. THE Mock_Data_Store SHALL provide a collection of Study_Tip strings.
3. THE Mock_Data_Store SHALL provide Achievement definitions with name, description, and earned status.
4. THE Study_Assistant SHALL read all session history, tips, and achievements from the Mock_Data_Store.
