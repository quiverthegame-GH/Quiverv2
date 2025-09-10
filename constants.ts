
export const CATEGORIES: string[] = ['General Knowledge', 'Science & Nature', 'History', 'Geography', 'Art & Literature', 'Movies & TV', 'Music', 'Sports'];
export const DIFFICULTIES: string[] = ['Easy', 'Medium', 'Hard', 'Expert', 'All Levels'];

// FIX: Use a more specific type for GAME_MODES to allow TypeScript to correctly infer key types for MODE_DURATIONS.
export const GAME_MODES: { BLITZ: 'Blitz'; STANDARD: 'Standard' } = {
    BLITZ: 'Blitz',
    STANDARD: 'Standard',
};

export const MODE_DURATIONS: { [key in 'Blitz' | 'Standard']: number } = {
    [GAME_MODES.BLITZ]: 30,
    [GAME_MODES.STANDARD]: 120,
};