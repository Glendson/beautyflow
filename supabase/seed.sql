-- supabase/seed.sql
-- Seed de teste iniciais para o BeautyFlow
-- Use apenas em ambiente de desenvolvimento / teste.
-- Para aplicar localmente: `npm run seed` ou executar este arquivo no SQL Editor.

-- Clinics
INSERT INTO public.clinics (id, name, slug, description, phone, email, is_active)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','Demo Clinic','demo-clinic','Clínica demo para testes','+5511999999999','demo@clinic.example',true)
ON CONFLICT (id) DO NOTHING;

-- Service Category
INSERT INTO public.service_categories (id, clinic_id, name, description)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e02','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','Facial','Serviços faciais padrão')
ON CONFLICT (id) DO NOTHING;

-- Service
INSERT INTO public.services (id, clinic_id, category_id, name, duration_minutes, price, is_active, description)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e03','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e02','Limpeza de Pele',45,120.00,true,'Limpeza profunda e hidratação')
ON CONFLICT (id) DO NOTHING;

-- Employee
INSERT INTO public.employees (id, clinic_id, name, email, phone, is_active)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e04','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','Ana Silva','ana@example.com','+5511999888777',true)
ON CONFLICT (id) DO NOTHING;

-- Employee services (junction)
INSERT INTO public.employee_services (employee_id, service_id)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e04','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e03')
ON CONFLICT DO NOTHING;

-- Room
INSERT INTO public.rooms (id, clinic_id, name, type, capacity, is_active)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e05','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','Sala 1','room',1,true)
ON CONFLICT (id) DO NOTHING;

-- Client
INSERT INTO public.clients (id, clinic_id, name, email, phone, notes)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e06','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','Maria Cliente','maria@example.com','+5511999777666','Cliente demo')
ON CONFLICT (id) DO NOTHING;

-- Appointment
INSERT INTO public.appointments (id, clinic_id, client_id, service_id, employee_id, room_id, start_time, end_time, status)
VALUES ('b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e07','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e01','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e06','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e03','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e04','b1e6e2f0-1d7f-4c9b-b7c4-1a2b3c4d5e05',NOW() + INTERVAL '2 days',NOW() + INTERVAL '2 days' + INTERVAL '45 minutes','scheduled')
ON CONFLICT (id) DO NOTHING;
