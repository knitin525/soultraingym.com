<?php

namespace App\Support;

class WebsiteContentDefaults
{
    public static function goalPages(): array
    {
        return [
            [
                'slug' => 'manage-my-weight',
                'title' => 'Manage My Weight',
                'short_label' => 'Manage My Weight',
                'card_summary' => 'Combine strength, cardio, dance or group sessions with practical weekly habits.',
                'opening' => 'Prefer lifting weights, joining a dance class or starting with cardio? Explore your options and tell the team what fits your week.',
                'activities' => [
                    'Strength & cardio training — alternate guided resistance machines, free weights and treadmill or cycle work.',
                    'Dance fitness — join Zumba, Bhangra or Bollywood batches if you enjoy staying active through music.',
                    'Group fitness & combat conditioning — coach-led group sessions that add structure to your week.',
                    'Practical nutrition conversations — align everyday home meals with a realistic training schedule.',
                ],
                'expectations' => [
                    'A relaxed tour of the rooftop floor and indoor equipment before you start.',
                    'Beginner-friendly coaching on posture, machine setup and choosing a steady weekly pace.',
                    'Freedom to mix gym-floor workouts with group classes depending on your schedule.',
                    'Any specific membership options, schedules or support details are confirmed directly with our Sector 20 team.',
                ],
                'questions' => [
                    'Which morning or evening timings work best for my weekly schedule?',
                    'How should a beginner balance strength training, cardio and group classes during the first month?',
                    'What kind of general nutrition guidance is available alongside regular gym sessions?',
                    'Can I visit the rooftop floor or book a trial session before choosing a confirmed membership?',
                ],
                'cta_label' => 'Enquire About This Goal',
                'show_nutrition_link' => true,
            ],
            [
                'slug' => 'build-strength',
                'title' => 'Build Strength',
                'short_label' => 'Build Strength',
                'card_summary' => 'Progress safely with free weights, machines and coach-guided technique.',
                'opening' => 'Looking to get stronger, improve posture and feel confident around barbells, dumbbells and machines? Start with fundamentals that build week by week.',
                'activities' => [
                    'Free weights & strength floor — guided dumbbell, barbell and compound movement practice.',
                    'Selectorized machines & cable stations — controlled resistance setups ideal for learning form.',
                    'Rooftop functional training — bodyweight, kettlebell and core stability work under the open sky.',
                ],
                'expectations' => [
                    'An introduction to safe warm-ups, machine adjustments and basic lifting technique.',
                    'Clear coaching cues so you learn proper range of motion before adding heavier weight.',
                    'Simple weekly splits (such as upper/lower or full-body days) suited to beginners and returning lifters.',
                ],
                'questions' => [
                    'Which floor coaches are available during my preferred workout hours for form checks?',
                    'Should I begin with a 3-day full-body routine before moving to split days?',
                    'What recovery habits and warm-up routines work best after strength sessions?',
                ],
                'cta_label' => 'Enquire About This Goal',
                'show_nutrition_link' => false,
            ],
            [
                'slug' => 'improve-stamina',
                'title' => 'Improve Stamina',
                'short_label' => 'Improve Stamina',
                'card_summary' => 'Boost daily energy and cardiovascular fitness through structured conditioning.',
                'opening' => 'Want more energy through the workday, better endurance on stairs and steady cardiovascular fitness? Build stamina gradually without burning out on day one.',
                'activities' => [
                    'Cardio zone & interval sessions — treadmills, bikes and steady-state or interval conditioning.',
                    'Combat training — boxing-inspired bag work, pad drills and footwork for full-body endurance.',
                    'Rooftop conditioning circuits — open-air movement blocks combining light resistance and cardio.',
                ],
                'expectations' => [
                    'Paced sessions where you start at a comfortable heart-rate effort and build duration over time.',
                    'Options to alternate indoor cardio equipment with high-energy rooftop or combat drills.',
                    'Practical guidance on hydration, breathing and recovery between sessions.',
                ],
                'questions' => [
                    'How long should a beginner cardio or conditioning session be in week one?',
                    'Which combat or conditioning batches suit someone building stamina from scratch?',
                    'How can I pair cardio days with light strength work so my legs recover well?',
                ],
                'cta_label' => 'Enquire About This Goal',
                'show_nutrition_link' => false,
            ],
            [
                'slug' => 'try-group-classes',
                'title' => 'Try Group Classes',
                'short_label' => 'Try Group Classes',
                'card_summary' => 'Stay consistent with Zumba, Bhangra, Bollywood, yoga and 40+ group batches.',
                'opening' => 'Prefer training alongside other people with music, energy and a coach leading the pace? Explore our group batches in Sector 20, Panchkula.',
                'activities' => [
                    'Dance batches — Zumba, Bhangra and Bollywood workouts that make cardio feel like a celebration.',
                    'Group fitness & aerobics — structured full-body group sessions for rhythm, mobility and endurance.',
                    'Yoga & 40+ fitness batches — supportive group sessions focused on flexibility, balance and steady movement.',
                    'Combat group sessions — coach-led drills in a welcoming, energetic batch setting.',
                ],
                'expectations' => [
                    'A welcoming batch atmosphere where beginners can follow at their own pace without judgement.',
                    'Clear instructor demonstrations and low-impact modifications whenever needed.',
                    'Consistent batch timings across the week so showing up becomes an easy habit.',
                ],
                'questions' => [
                    'What are the current timings for dance, yoga, aerobics and 40+ group batches?',
                    'Which beginner-friendly class is best for my first trial visit?',
                    'What shoes, water bottle or mat items should I bring to my first group class?',
                ],
                'cta_label' => 'Enquire About This Goal',
                'show_nutrition_link' => false,
            ],
        ];
    }

    public static function nutritionArticles(): array
    {
        return [
            [
                'slug' => 'build-a-balanced-indian-lunch',
                'title' => 'Build a balanced Indian lunch',
                'summary' => 'A practical way to structure everyday home foods like dal, chana, sabzi and roti without complicated tracking.',
                'paragraphs' => [
                    'A balanced lunch does not require special packaged foods. Start with your regular home plate and aim to fill roughly half of it with cooked seasonal sabzi and fresh raw vegetables such as cucumber, tomato or carrot salad.',
                    'Use a quarter of the plate for protein-rich staples like a bowl of yellow dal, rajma or boiled/cooked chana, paired with curd if you enjoy it. Use the remaining quarter for whole-wheat roti or a modest serving of rice so energy stays steady through the afternoon.',
                    'Following WHO India’s Healthy Diet guidance, keep cooking oils moderate, limit extra table salt and avoid turning every meal into deep-fried snacks. A whole seasonal fruit later in the afternoon rounds out the day naturally.',
                ],
            ],
            [
                'slug' => 'easy-ways-to-add-variety-to-your-meals',
                'title' => 'Easy ways to add variety to your meals',
                'summary' => 'Simple rotation ideas across dal, chana, sabzi, fruit and roti so everyday eating stays enjoyable.',
                'paragraphs' => [
                    'Eating well becomes much easier when meals do not feel repetitive. Rotate your protein sources across the week — switch between moong dal, masoor dal, kala chana, kabuli chana or sprouts so you get varied nutrients from familiar kitchen staples.',
                    'Bring colour to your sabzi by picking whatever is fresh in season, mixing leafy greens like palak or methi with vegetables such as bhindi, lauki, beans or cauliflower. You can also rotate plain wheat roti with jowar, bajra or multigrain roti when available at home.',
                    'In line with WHO India’s Healthy Diet guidance, aim for plenty of vegetables and fresh whole fruit across the day rather than fruit juices or sugary drinks. Keeping roasted chana and a piece of fresh fruit handy makes mid-evening snacking simple and practical.',
                ],
            ],
            [
                'slug' => 'what-to-ask-about-nutrition-support-at-the-gym',
                'title' => 'What to ask about nutrition support at the gym',
                'summary' => 'Practical questions to bring to your first conversation with the Soul Train team.',
                'paragraphs' => [
                    'When you visit the gym, ask how general nutrition guidance fits into your membership and how coaches help align meal timing with morning or evening workouts. Sharing whether you eat vegetarian, eggetarian or non-vegetarian home food helps keep suggestions realistic.',
                    'Ask for practical habits around everyday meals — for example, how to pair dal, chana, sabzi, fruit and roti around your training days without needing expensive supplements or strict crash plans.',
                    'Keep in mind that gym nutrition guidance is general and practical, based on widely accepted principles such as WHO India’s Healthy Diet guidance. If you have diabetes, thyroid concerns, high blood pressure or any medical condition, ask your doctor or a registered clinical dietitian for personalised medical advice.',
                ],
            ],
        ];
    }

    public static function mergeGoalPages(?string $storedJson): array
    {
        $defaults = self::goalPages();
        $stored = json_decode($storedJson ?? '[]', true);
        if (!is_array($stored) || empty($stored)) {
            return $defaults;
        }

        $bySlug = collect($stored)->keyBy('slug');
        return collect($defaults)->map(function ($def) use ($bySlug) {
            $override = $bySlug->get($def['slug']);
            if (!is_array($override)) {
                return $def;
            }
            return [
                'slug' => $def['slug'],
                'title' => $override['title'] ?: $def['title'],
                'short_label' => $override['short_label'] ?: $def['short_label'],
                'card_summary' => $override['card_summary'] ?: $def['card_summary'],
                'opening' => $override['opening'] ?: $def['opening'],
                'activities' => !empty($override['activities']) && is_array($override['activities']) ? array_values($override['activities']) : $def['activities'],
                'expectations' => !empty($override['expectations']) && is_array($override['expectations']) ? array_values($override['expectations']) : $def['expectations'],
                'questions' => !empty($override['questions']) && is_array($override['questions']) ? array_values($override['questions']) : $def['questions'],
                'cta_label' => $override['cta_label'] ?: $def['cta_label'],
                'show_nutrition_link' => (bool) ($override['show_nutrition_link'] ?? $def['show_nutrition_link']),
            ];
        })->all();
    }

    public static function mergeNutritionArticles(?string $storedJson): array
    {
        $defaults = self::nutritionArticles();
        $stored = json_decode($storedJson ?? '[]', true);
        if (!is_array($stored) || empty($stored)) {
            return $defaults;
        }

        $bySlug = collect($stored)->keyBy('slug');
        return collect($defaults)->map(function ($def) use ($bySlug) {
            $override = $bySlug->get($def['slug']);
            if (!is_array($override)) {
                return $def;
            }
            return [
                'slug' => $def['slug'],
                'title' => $override['title'] ?: $def['title'],
                'summary' => $override['summary'] ?: $def['summary'],
                'paragraphs' => !empty($override['paragraphs']) && is_array($override['paragraphs']) ? array_values($override['paragraphs']) : $def['paragraphs'],
            ];
        })->all();
    }
}
