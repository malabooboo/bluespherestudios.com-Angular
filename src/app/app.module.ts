import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {ScrollToDirective} from '@shared/directives/scroll-to.directive';

import {SectionAboutComponent} from '../section-about/section-about.component';
import {SectionContactComponent} from '../section-contact/section-contact.component';
import {SectionHeroComponent} from '../section-hero/section-hero.component';
import {SectionWorkModule} from '../section-work/section-work.module';
import {SectionPastWorkComponent} from 'section-past-work/section-past-work.component';
import {SectionService} from '@services/section.service';
import {SectionStatsComponent} from 'section-stats/section-stats.component';
import {WindowRef} from '@services/window-ref.service';
import {LogoComponent} from '@shared/logo/logo.component';
import {SvgAssetsComponent} from '@shared/svg-assets/svg-assets.component';
import {SiteFooterComponent} from '../site-footer/site-footer.component';
import {SiteHeaderComponent} from '../site-header/site-header.component';

import {AppComponent} from './app.component';

@NgModule({
  declarations: [
    AppComponent,
    LogoComponent,
    SiteHeaderComponent,
    SiteFooterComponent,
    SectionContactComponent,
    SectionAboutComponent,
    SectionHeroComponent,
    SectionPastWorkComponent,
    SectionStatsComponent,
    SvgAssetsComponent,
    ScrollToDirective
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    SectionWorkModule
  ],
  providers: [WindowRef, SectionService],
  bootstrap: [AppComponent]
})
export class AppModule {}
