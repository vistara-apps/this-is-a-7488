/**
 * State-specific legal information database for RightsGuard
 * Contains essential rights information for each US state
 */

export const stateLegalInfo = {
  'Alabama': {
    state: 'Alabama',
    rightsSummary: 'Alabama follows federal constitutional protections. You have the right to remain silent and refuse searches without a warrant.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask: "Am I free to go?"'
    ],
    scriptExamples: {
      trafficStop: "Officer, I understand you've stopped me. I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to any searches. Am I free to go?",
      homeVisit: "Officer, may I see your identification and warrant? I'm exercising my right to remain silent and do not consent to entry or searches.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained or am I free to go?"
    },
    specificLaws: {
      stopAndFrisk: 'Police may pat down for weapons if they have reasonable suspicion of criminal activity and believe you may be armed.',
      vehicleSearch: 'Police need probable cause or consent to search your vehicle. You can refuse consent.',
      homeEntry: 'Police generally need a warrant to enter your home unless there are exigent circumstances.',
      idRequirements: 'Alabama does not have a stop-and-identify law. You are not required to provide ID unless arrested.',
      recordingRights: 'You have the right to record police in public spaces as long as you do not interfere with their duties.'
    }
  },

  'Alaska': {
    state: 'Alaska',
    rightsSummary: 'Alaska has strong privacy protections under its state constitution. Recording police is explicitly protected.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'You may record the interaction'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to searches. I am recording this interaction for my safety.",
      homeVisit: "Officer, I need to see a warrant before you can enter. I'm exercising my right to remain silent.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained?"
    },
    specificLaws: {
      stopAndFrisk: 'Police may frisk for weapons with reasonable suspicion, but searches require probable cause or consent.',
      vehicleSearch: 'Vehicle searches require probable cause, consent, or a warrant.',
      homeEntry: 'Alaska has strong home privacy protections. Warrants are generally required.',
      idRequirements: 'No stop-and-identify law. ID not required unless arrested.',
      recordingRights: 'Recording police is explicitly protected under Alaska law.'
    }
  },

  'Arizona': {
    state: 'Arizona',
    rightsSummary: 'Arizona is a stop-and-identify state. You must provide ID if lawfully detained and asked.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Provide ID if lawfully detained and asked',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask if you are being detained'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will provide my license and registration. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, I need to see a warrant. I'm exercising my right to remain silent and do not consent to entry.",
      publicQuestioning: "Officer, am I being detained? If so, here is my ID. I'm exercising my right to remain silent."
    },
    specificLaws: {
      stopAndFrisk: 'Police may stop and frisk with reasonable suspicion of criminal activity.',
      vehicleSearch: 'Police may search vehicles with probable cause or consent.',
      homeEntry: 'Warrants generally required unless exigent circumstances exist.',
      idRequirements: 'Must provide ID if lawfully detained and asked (stop-and-identify state).',
      recordingRights: 'You may record police in public, but must not interfere with their duties.'
    }
  },

  'Arkansas': {
    state: 'Arkansas',
    rightsSummary: 'Arkansas follows federal constitutional standards. No stop-and-identify requirement.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask: "Am I free to go?"'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, may I see your warrant? I'm exercising my right to remain silent and do not consent to entry.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained or am I free to go?"
    },
    specificLaws: {
      stopAndFrisk: 'Terry stops allowed with reasonable suspicion. Frisks require reasonable belief of weapons.',
      vehicleSearch: 'Probable cause or consent required for vehicle searches.',
      homeEntry: 'Warrants generally required for home entry.',
      idRequirements: 'No stop-and-identify law. ID not required unless arrested.',
      recordingRights: 'Recording police in public is generally protected as long as you do not interfere.'
    }
  },

  'California': {
    state: 'California',
    rightsSummary: 'California has strong privacy protections and explicit recording rights. No stop-and-identify law.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'You may record the interaction'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will provide my license and registration as required. I'm exercising my right to remain silent and do not consent to any searches. I am recording this interaction.",
      homeVisit: "Officer, I need to see a warrant before you can enter my home. I'm exercising my right to remain silent and do not consent to entry or searches.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained or am I free to go? I am recording this interaction."
    },
    specificLaws: {
      stopAndFrisk: 'Police may conduct Terry stops with reasonable suspicion. Frisks require reasonable belief of weapons.',
      vehicleSearch: 'Police need probable cause or consent to search vehicles. California has strong vehicle privacy protections.',
      homeEntry: 'Strong warrant requirements. Police generally cannot enter without a warrant or exigent circumstances.',
      idRequirements: 'No stop-and-identify law. You are not required to provide ID unless arrested or driving.',
      recordingRights: 'California explicitly protects the right to record police. It is illegal for police to prevent recording.'
    }
  },

  'Colorado': {
    state: 'Colorado',
    rightsSummary: 'Colorado follows federal standards with some enhanced privacy protections. No stop-and-identify law.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask: "Am I free to go?"'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, may I see your warrant? I'm exercising my right to remain silent and do not consent to entry.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained?"
    },
    specificLaws: {
      stopAndFrisk: 'Terry stops allowed with reasonable suspicion. Frisks require reasonable belief of weapons.',
      vehicleSearch: 'Probable cause or consent required. Colorado has some enhanced vehicle privacy protections.',
      homeEntry: 'Warrants generally required. Colorado has strong home privacy protections.',
      idRequirements: 'No stop-and-identify law. ID not required unless arrested.',
      recordingRights: 'Recording police in public is protected. Police cannot prohibit recording.'
    }
  },

  'Connecticut': {
    state: 'Connecticut',
    rightsSummary: 'Connecticut follows federal constitutional protections with some state-specific enhancements.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask: "Am I free to go?"'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, I need to see a warrant. I'm exercising my right to remain silent and do not consent to entry.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained or am I free to go?"
    },
    specificLaws: {
      stopAndFrisk: 'Police may conduct Terry stops with reasonable suspicion of criminal activity.',
      vehicleSearch: 'Probable cause or consent required for vehicle searches.',
      homeEntry: 'Warrants generally required for home entry.',
      idRequirements: 'No stop-and-identify law. ID not required unless arrested.',
      recordingRights: 'You may record police in public spaces as long as you do not interfere.'
    }
  },

  'Delaware': {
    state: 'Delaware',
    rightsSummary: 'Delaware is a stop-and-identify state. You must provide ID if lawfully stopped and asked.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Provide ID if lawfully stopped and asked',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask if you are being detained'
    ],
    scriptExamples: {
      trafficStop: "Officer, here is my license and registration. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, I need to see a warrant. I'm exercising my right to remain silent.",
      publicQuestioning: "Officer, am I being detained? If so, here is my ID. I'm exercising my right to remain silent."
    },
    specificLaws: {
      stopAndFrisk: 'Police may stop and frisk with reasonable suspicion.',
      vehicleSearch: 'Probable cause or consent required for vehicle searches.',
      homeEntry: 'Warrants generally required unless exigent circumstances.',
      idRequirements: 'Must provide ID if lawfully stopped and asked (stop-and-identify state).',
      recordingRights: 'Recording police in public is generally allowed if you do not interfere.'
    }
  },

  'Florida': {
    state: 'Florida',
    rightsSummary: 'Florida is a stop-and-identify state. You must provide ID if lawfully detained and asked.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Provide ID if lawfully detained and asked',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask if you are being detained'
    ],
    scriptExamples: {
      trafficStop: "Officer, here is my license and registration. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, I need to see a warrant before you can enter. I'm exercising my right to remain silent.",
      publicQuestioning: "Officer, am I being detained? If so, here is my ID. I'm exercising my right to remain silent."
    },
    specificLaws: {
      stopAndFrisk: 'Police may conduct investigative stops with reasonable suspicion.',
      vehicleSearch: 'Probable cause or consent required. Florida has specific vehicle search procedures.',
      homeEntry: 'Warrants required unless exigent circumstances exist.',
      idRequirements: 'Must provide ID if lawfully detained and asked (stop-and-identify state).',
      recordingRights: 'You may record police in public, but Florida has specific laws about audio recording consent.'
    }
  },

  'Georgia': {
    state: 'Georgia',
    rightsSummary: 'Georgia is a stop-and-identify state. You must provide ID if lawfully stopped and asked.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Provide ID if lawfully stopped and asked',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask if you are being detained'
    ],
    scriptExamples: {
      trafficStop: "Officer, here is my license and registration. I'm exercising my right to remain silent and do not consent to searches.",
      homeVisit: "Officer, I need to see a warrant. I'm exercising my right to remain silent and do not consent to entry.",
      publicQuestioning: "Officer, am I being detained? If so, here is my ID. I'm exercising my right to remain silent."
    },
    specificLaws: {
      stopAndFrisk: 'Police may stop and frisk with reasonable suspicion of criminal activity.',
      vehicleSearch: 'Probable cause or consent required for vehicle searches.',
      homeEntry: 'Warrants generally required for home entry.',
      idRequirements: 'Must provide ID if lawfully stopped and asked (stop-and-identify state).',
      recordingRights: 'Recording police in public is generally protected as long as you do not interfere.'
    }
  }

  // Note: This is a sample of states. In a production app, you would include all 50 states
  // and territories with comprehensive, up-to-date legal information.
}

/**
 * Get legal information for a specific state
 * @param {string} state - State name
 * @returns {Object|null} State legal information or null if not found
 */
export const getStateLegalInfo = (state) => {
  return stateLegalInfo[state] || null
}

/**
 * Get all available states
 * @returns {Array} Array of state names
 */
export const getAvailableStates = () => {
  return Object.keys(stateLegalInfo).sort()
}

/**
 * Search for states by name (partial matching)
 * @param {string} query - Search query
 * @returns {Array} Array of matching state names
 */
export const searchStates = (query) => {
  if (!query) return getAvailableStates()
  
  const lowercaseQuery = query.toLowerCase()
  return getAvailableStates().filter(state => 
    state.toLowerCase().includes(lowercaseQuery)
  )
}

/**
 * Get default legal information for unknown states
 * @returns {Object} Default legal information
 */
export const getDefaultLegalInfo = () => {
  return {
    state: 'Unknown',
    rightsSummary: 'You have constitutional rights under the Fourth and Fifth Amendments. You have the right to remain silent and refuse searches without a warrant.',
    interactionProtocols: [
      'Remain calm and respectful',
      'Keep hands visible',
      'State: "I am exercising my right to remain silent"',
      'Do not consent to searches',
      'Ask: "Am I free to go?"'
    ],
    scriptExamples: {
      trafficStop: "Officer, I will comply with lawful orders. I'm exercising my right to remain silent and do not consent to any searches. Am I free to go?",
      homeVisit: "Officer, may I see your identification and warrant? I'm exercising my right to remain silent and do not consent to entry or searches.",
      publicQuestioning: "Officer, I'm exercising my right to remain silent. Am I being detained or am I free to go?"
    },
    specificLaws: {
      stopAndFrisk: 'Under Terry v. Ohio, police may briefly stop and frisk you if they have reasonable suspicion of criminal activity.',
      vehicleSearch: 'Police generally need probable cause or your consent to search your vehicle.',
      homeEntry: 'Police generally need a warrant to enter your home unless there are exigent circumstances.',
      idRequirements: 'Check your state laws. Some states require ID when lawfully stopped, others do not.',
      recordingRights: 'You generally have the right to record police in public spaces, but check local laws.'
    }
  }
}
