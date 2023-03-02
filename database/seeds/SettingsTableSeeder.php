<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class SettingsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $now = now();
        DB::table('settings')->insert([
            'meta_key' => 'contact_email',
            'meta_value' => 'sundayschool@stgr.org',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'video_tutorial',
            'meta_value' => 'https://youtu.be/k0MC1gXQyRM',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'twitter_link',
            'meta_value' => 'https://twitter.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'facebook_link',
            'meta_value' => 'https://facebook.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'instagram_link',
            'meta_value' => 'https://instagram.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'app_version',
            'meta_value' => 'CPSSC V1.0',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'app_developer',
            'meta_value' => 'ECCENTRIC BUSINESS INTELLIGENCE
eccentricbi.com
support@eccentricbi.com',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'about',
            'meta_value' => 'Coptic Sunday School Curriculum (Coptic SSC) is a mobile application that contains a comprehensive list of readings and materials catered to teaching young children, youth and adults about various topics in the Coptic Orthodox Church.

One of its main purposes is to provide teachers and students with a comprehensive curriculum for Sunday School with various means of teaching lesson topics though references to the Holy Bible, Sayings of the Church Fathers, Videos, Songs, Hymns, and colouring activities.

For each age group, a curriculum has been carefully designed to cover psychologically relevant themes discussing Scripture, Dogma, Spirituality, Church Rituals and Morals. Additionally, the curriculum has been designed to discuss topics corresponding to the time of fasts/feasts in the Calendar which shift every year. The calendar selection feature allows users to utilize the correct curriculum depending on the current year as well as being able to select curriculums of other years.

The mobile application is both available online and offline. All books are available for offline viewing.

Note: all multimedia content such as songs/hymns and videos are only available through internet access.

Coptic SSC is a wonderful tool, gathering together writings from our Church’s stores of spiritual wisdom, from centuries past until today, to bring our children to our Lord Jesus Christ.

Content List:

- Curriculum (Main Sunday School Curriculum for Preschool to Grade 12)
- Servant’s Prep (A curriculum tailored to prepare servants to teach youth in a Holy manner)
- Hymn of Praise (Praises for several major Saints/Martyrs of the Coptic Orthodox Church)
- Contemporary (88 lessons addressing many modern-day issues and how to deal with them)
- Church Agape (Lessons intended to be discussed with the congregation as they share a meal together after the Divine Liturgy)
- Spiritual Subjects (Commentary on 30 common spiritual subjects)
- Colouring (Directed to children to help them learn about Biblical stories and concepts)
- Hymns & Songs (Library of hymns & songs for praise)
- Videos (Library of videos used to aid children in learning about Biblical stories)
- Sermonettes (A collection of short sermons)

For more information about Coptic SSC, visit https://copticssc.org/.

Please direct any comment or questions to:
Fr. Rueiss Awad
fr.Rueiss.Awad@stgr.org',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'about_updated',
            'meta_value' => '2023-02-13',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'terms',
            'meta_value' => 'Terms of Use for STGR ORG Sunday School Curriculum App

Welcome to the STGR ORG Sunday School Curriculum  App (“App”). This App is offered by STGR ORG, a religious organization, and is intended for use by Church Sunday school Servants and parents for the purpose of accessing Sunday curriculum and other religious materials (“Materials”). By accessing or using the App, you agree to be bound by these Terms of Use (“Terms”). If you do not agree to these Terms, you may not access or use the App.

1. Use of the App and Materials

The App is made available to you for your personal, non-commercial use only. You may use the App to access and view the Materials, listen to the songs and view the videos available through the App. You may download the Materials and songs to your device for offline use. However, you may not use the Materials or songs for any other purpose, including but not limited to, reproducing, distributing, or sharing the Materials or songs with others.

2. Ownership of Materials

The Materials and songs are owned by STGR ORG or its affiliates or licensors, and are protected by copyright and other intellectual property laws. You may not use the Materials or songs for any purpose other than for your personal, non-commercial use in accordance with these Terms.

3. Third-Party Materials

The App may include links to third-party materials, including but not limited to, videos hosted on YouTube (“Third-Party Materials”). STGR ORG is not responsible for and does not endorse any Third-Party Materials. You acknowledge and agree that STGR ORG is not responsible or liable for any content, advertising, products, or other materials on or available from third-party websites or sources.  You acknowledge and agree that STGR ORG will not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such Third-Party Materials.

4. Proprietary Rights

The App and its content, including but not limited to, text, software, scripts, graphics, photos, sounds, music, videos, interactive features and the like (“Content”), and the trademarks, service marks and logos contained therein (“Marks”), are owned by or licensed to STGR ORG, subject to copyright and other intellectual property rights under United States and foreign laws and international conventions. Content on the App is provided to you “AS IS” for your information and personal use only and may not be used, copied, reproduced, distributed, transmitted, broadcast, displayed, sold, licensed, or otherwise exploited for any other purposes whatsoever without the prior written consent of the respective owners. STGR ORG reserves all rights not expressly granted in and to the App and the Content.
Disclaimer of Warranties. The App and the Materials are provided on an “AS IS” and “AS AVAILABLE” basis. STGR ORG makes no representations or warranties of any kind, express or implied, as to the operation of the App or the information, content, materials or products included on the App. You expressly agree that your use of the App is at your sole risk.

5. Limitation of Liability

In no event shall STGR ORG be liable for any damages, including without limitation, indirect, incidental, special, punitive, or consequential damages, arising from the use of the Sunday School App or the content available through it.

6. Changes to Terms of Use

STGR ORG reserves the right to update or modify the terms and conditions outlined in this Terms of Use page at any time without notice. The user is responsible for periodically reviewing the terms and conditions for any changes.

7. Governing Law

These terms and conditions shall be governed by and construed in accordance with the laws of the jurisdiction in which the STGR ORG is based.

8. Acceptance of Terms of Use

By accessing and using the Sunday School App, the user acknowledges that they have read, understood, and agree to be bound by the terms and conditions outlined in this Terms of Use page.

Thank you for using the Sunday School App by STGR ORG. We hope that the app will be a valuable resource for your Sunday school teachings.',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'terms_updated',
            'meta_value' => '2023-02-13',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'privacy',
            'meta_value' => 'Thank you for using the Sunday School Carriculium App offered by STGR ORG. We value your privacy and are committed to protecting it. This Privacy Statement explains how we collect and use information about our users.

Collection of Information:

Our App does not collect any personal information about our users. We do not require you to provide any personal information such as your name, email address, or any other identifiable information.

Use of Information:

We do not use any information about our users for any purpose other than providing and improving the Sunday School Carriculium App. We do not share any information about our users with any third parties.

Cookies and Tracking:

Our App does not use cookies or any other tracking technologies. We do not collect any information about your usage of our App.

Changes to the Privacy Statement:

We reserve the right to modify this Privacy Statement at any time. We will notify you of any changes by posting an updated version on our website. Your continued use of the App following any changes to this Privacy Statement will constitute your acceptance of such changes.

Contact Us:

If you have any questions or concerns about our Privacy Statement, please contact us at fr.Rueiss.Awad@stgr.org

Thank you for using the Sunday School Carriculium App.',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'privacy_updated',
            'meta_value' => '2023-02-14',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'books_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'curriculums_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'years_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'colouring_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'songs_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'videos_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        DB::table('settings')->insert([
            'meta_key' => 'sermonettes_update',
            'meta_value' => '2023-01-15 00:00:00',
            'created_at' => $now,
            'updated_at' => $now,
        ]);
    }
}
