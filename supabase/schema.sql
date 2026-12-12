-- StressMatch Bio 2.0 - Complete PostgreSQL / Supabase Relational Schema
-- Team VITALSYNC (Team ID: 10)
-- Members: MUKESH M, KANISHA M, MUGIL P S

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles (User records linked to auth.users)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    user_type TEXT CHECK (user_type IN ('Farmer', 'Researcher', 'Student', 'Agronomist', 'Other')) DEFAULT 'Farmer',
    organization TEXT,
    preferred_language TEXT DEFAULT 'en',
    default_unit TEXT CHECK (default_unit IN ('acre', 'hectare', 'sq_meter')) DEFAULT 'acre',
    default_currency TEXT DEFAULT 'INR',
    onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Farms
CREATE TABLE IF NOT EXISTS farms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    country TEXT NOT NULL DEFAULT 'India',
    state TEXT NOT NULL,
    district TEXT NOT NULL,
    village TEXT,
    total_area NUMERIC(10, 2) NOT NULL CHECK (total_area > 0),
    area_unit TEXT CHECK (area_unit IN ('acre', 'hectare', 'sq_meter')) DEFAULT 'acre',
    current_crop TEXT,
    planned_season TEXT NOT NULL,
    irrigation_type TEXT NOT NULL,
    water_availability TEXT NOT NULL,
    soil_type TEXT,
    known_salinity_concern BOOLEAN DEFAULT FALSE,
    known_drought_concern BOOLEAN DEFAULT FALSE,
    notes TEXT,
    is_archived BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Plots
CREATE TABLE IF NOT EXISTS plots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farm_id UUID NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    plot_name TEXT NOT NULL,
    area NUMERIC(10, 2) NOT NULL,
    soil_type TEXT,
    current_crop TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Soil & Water Assessments
CREATE TABLE IF NOT EXISTS soil_assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farm_id UUID NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    assessment_date DATE NOT NULL,
    test_source TEXT NOT NULL,
    is_synthetic_demo BOOLEAN DEFAULT FALSE,
    soil_ph NUMERIC(4, 2),
    soil_ec NUMERIC(6, 2),
    ec_unit TEXT DEFAULT 'dS/m',
    ec_method TEXT NOT NULL,
    soil_texture TEXT,
    organic_carbon_pct NUMERIC(4, 2),
    nitrogen_kg_ha NUMERIC(6, 2),
    phosphorus_kg_ha NUMERIC(6, 2),
    potassium_kg_ha NUMERIC(6, 2),
    drainage_condition TEXT,
    water_ec NUMERIC(6, 2),
    water_ec_unit TEXT DEFAULT 'dS/m',
    water_quality_category TEXT,
    salinity_class TEXT,
    ph_class TEXT,
    identified_constraints JSONB DEFAULT '[]'::jsonb,
    missing_critical_tests JSONB DEFAULT '[]'::jsonb,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Crop Records (Public Reference Dataset)
CREATE TABLE IF NOT EXISTS crop_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    common_name TEXT NOT NULL,
    scientific_name TEXT NOT NULL,
    suitable_climate TEXT NOT NULL,
    typical_duration_days INT NOT NULL,
    soil_preferences TEXT NOT NULL,
    salinity_threshold_ece NUMERIC(4, 2) NOT NULL,
    salinity_yield_loss_per_dsm NUMERIC(4, 2) NOT NULL,
    drought_tolerance TEXT NOT NULL,
    water_requirement_mm INT NOT NULL,
    suitable_seasons JSONB NOT NULL,
    market_potential TEXT NOT NULL,
    verified_source TEXT NOT NULL,
    is_scientific_demonstration BOOLEAN DEFAULT FALSE,
    limitations TEXT,
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Crop Comparisons (User-saved comparisons)
CREATE TABLE IF NOT EXISTS crop_comparisons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    farm_id UUID REFERENCES farms(id) ON DELETE CASCADE,
    compared_crop_ids JSONB NOT NULL,
    user_priorities JSONB NOT NULL,
    results_summary JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Financial Scenarios
CREATE TABLE IF NOT EXISTS financial_scenarios (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farm_id UUID NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    crop_name TEXT NOT NULL,
    cultivated_area NUMERIC(10, 2) NOT NULL,
    area_unit TEXT DEFAULT 'acre',
    currency TEXT DEFAULT 'INR',
    expected_yield_per_unit NUMERIC(10, 2) NOT NULL,
    yield_unit_name TEXT NOT NULL,
    selling_price_per_unit NUMERIC(10, 2) NOT NULL,
    total_harvest NUMERIC(10, 2) NOT NULL,
    total_revenue NUMERIC(12, 2) NOT NULL,
    total_cultivation_cost NUMERIC(12, 2) NOT NULL,
    estimated_net_return NUMERIC(12, 2) NOT NULL,
    net_return_per_area_unit NUMERIC(12, 2) NOT NULL,
    break_even_selling_price NUMERIC(10, 2) NOT NULL,
    break_even_yield NUMERIC(10, 2) NOT NULL,
    scenarios JSONB NOT NULL,
    source_and_date_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Financial Cost Items
CREATE TABLE IF NOT EXISTS financial_cost_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    scenario_id UUID NOT NULL REFERENCES financial_scenarios(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    label TEXT NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    is_per_acre BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Research References
CREATE TABLE IF NOT EXISTS research_references (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    citation_short TEXT NOT NULL,
    title TEXT NOT NULL,
    authors TEXT NOT NULL,
    journal TEXT NOT NULL,
    year INT NOT NULL,
    doi TEXT,
    url TEXT,
    target_crop TEXT NOT NULL,
    target_stress TEXT NOT NULL,
    candidate_strains JSONB DEFAULT '[]'::jsonb,
    key_findings TEXT NOT NULL,
    study_limitations TEXT,
    relevant_pages_tables_figures TEXT,
    is_peer_reviewed BOOLEAN DEFAULT TRUE,
    is_core_reference BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Microbial Candidates
CREATE TABLE IF NOT EXISTS microbial_candidates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    candidate_name TEXT NOT NULL,
    exact_strain_id TEXT NOT NULL,
    species TEXT NOT NULL,
    microbial_group TEXT NOT NULL,
    source_publication TEXT NOT NULL,
    doi_or_url TEXT,
    crop_studied TEXT NOT NULL,
    scientific_crop_name TEXT NOT NULL,
    stress_type_studied TEXT NOT NULL,
    stress_intensity_reported TEXT NOT NULL,
    experimental_environment TEXT NOT NULL,
    growth_stage_studied TEXT NOT NULL,
    traits JSONB NOT NULL,
    measured_outcomes TEXT NOT NULL,
    experimental_design TEXT NOT NULL,
    control_group_described TEXT NOT NULL,
    replication_details TEXT NOT NULL,
    duration_days INT,
    compatibility_evidence_note TEXT,
    biosafety_information TEXT NOT NULL,
    important_limitations TEXT,
    data_confidence_rating TEXT NOT NULL,
    exact_page_or_table_ref TEXT,
    evidence_status TEXT NOT NULL,
    reviewer_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Proposed Consortia
CREATE TABLE IF NOT EXISTS proposed_consortia (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    target_crop TEXT NOT NULL,
    target_stress TEXT NOT NULL,
    selected_candidate_ids JSONB NOT NULL,
    rationale TEXT NOT NULL,
    complementary_traits_identified JSONB NOT NULL,
    known_compatibility_findings TEXT,
    potential_biological_risks JSONB NOT NULL,
    missing_evidence_gaps JSONB NOT NULL,
    recommended_laboratory_compatibility_tests JSONB NOT NULL,
    recommended_plant_validation_experiment TEXT NOT NULL,
    hypothesis_label TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Validation Plans
CREATE TABLE IF NOT EXISTS validation_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    target_crop TEXT NOT NULL,
    target_variety TEXT NOT NULL,
    target_stress TEXT NOT NULL,
    stress_intensity_and_method TEXT NOT NULL,
    consortium_or_candidate_id TEXT,
    consortium_name TEXT,
    experimental_setting TEXT NOT NULL,
    growth_stage TEXT NOT NULL,
    available_equipment JSONB NOT NULL,
    duration_days INT NOT NULL,
    replication_capacity INT NOT NULL,
    research_question TEXT NOT NULL,
    hypothesis_statement TEXT NOT NULL,
    objectives JSONB NOT NULL,
    treatments JSONB NOT NULL,
    measurement_schedule JSONB NOT NULL,
    primary_outcomes JSONB NOT NULL,
    data_recording_template_headers JSONB NOT NULL,
    statistical_analysis_approach TEXT NOT NULL,
    biosafety_checklist JSONB NOT NULL,
    predefined_success_criteria TEXT NOT NULL,
    limitations TEXT NOT NULL,
    follow_up_decision_points TEXT NOT NULL,
    is_draft BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Decision Reports
CREATE TABLE IF NOT EXISTS decision_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    farm_id UUID NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    generated_date DATE NOT NULL,
    author_role TEXT NOT NULL,
    executive_summary TEXT NOT NULL,
    farm_profile_data JSONB NOT NULL,
    soil_assessment_data JSONB,
    selected_crop_suitability JSONB,
    financial_scenario_data JSONB,
    selected_microbial_candidates JSONB,
    mismatch_analysis_flags JSONB,
    consortium_hypothesis JSONB,
    validation_plan_summary JSONB,
    prioritized_action_list JSONB NOT NULL,
    scientific_references JSONB NOT NULL,
    assumptions_and_limitations JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Notifications & Tasks
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT CHECK (type IN ('warning', 'info', 'action_needed', 'success')),
    route_link TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE farms ENABLE ROW LEVEL SECURITY;
ALTER TABLE plots ENABLE ROW LEVEL SECURITY;
ALTER TABLE soil_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE crop_comparisons ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE financial_cost_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposed_consortia ENABLE ROW LEVEL SECURITY;
ALTER TABLE validation_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE decision_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Public reference tables can be read by any authenticated or anonymous user
ALTER TABLE crop_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE research_references ENABLE ROW LEVEL SECURITY;
ALTER TABLE microbial_candidates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public crops are viewable by all" ON crop_records FOR SELECT USING (true);
CREATE POLICY "Public references are viewable by all" ON research_references FOR SELECT USING (true);
CREATE POLICY "Public microbial candidates are viewable by all" ON microbial_candidates FOR SELECT USING (true);

-- User-owned tables are viewable and manageable strictly by their owners
CREATE POLICY "Users can manage own profile" ON profiles FOR ALL USING (auth.uid() = id);
CREATE POLICY "Users can manage own farms" ON farms FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own plots" ON plots FOR ALL USING (farm_id IN (SELECT id FROM farms WHERE user_id = auth.uid()));
CREATE POLICY "Users can manage own soil assessments" ON soil_assessments FOR ALL USING (farm_id IN (SELECT id FROM farms WHERE user_id = auth.uid()));
CREATE POLICY "Users can manage own financial scenarios" ON financial_scenarios FOR ALL USING (farm_id IN (SELECT id FROM farms WHERE user_id = auth.uid()));
CREATE POLICY "Users can manage own consortia" ON proposed_consortia FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own validation plans" ON validation_plans FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own reports" ON decision_reports FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own notifications" ON notifications FOR ALL USING (auth.uid() = user_id);
