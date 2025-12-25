import { Component, OnInit, ViewChild, ElementRef, AfterViewInit, Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

import MetisMenu from 'metismenujs';

import { MENU } from './menu';
import { MenuItem } from './menu.model';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, AfterViewInit {

  @ViewChild('sidebarToggler') sidebarToggler: ElementRef;
sidebarExpanded = false;
activeMenuIndex: number | null = null;
selectedMenuItem: any = null;

  menuItems: MenuItem[] = [];
  @ViewChild('sidebarMenu') sidebarMenu: ElementRef;
  showSubItems:boolean=false;
showAllItems: boolean = false;
 applications: any[] = [];
  showSubItemsSidebar = false; // controls second sidebar visibility
  selectedApp: any = null; // stores the app clicked
  showRightModal = false; // control modal visibility
popupPosition = { top: '0px', left: '0px' };
activeMainIndex: number | null = null;
activeSubIndex: number | null = null;




  constructor(@Inject(DOCUMENT) private document: Document, private renderer: Renderer2, router: Router) { 
    router.events.forEach((event) => {
      if (event instanceof NavigationEnd) {

        /**
         * Activating the current active item dropdown
         */
        this._activateMenuDropdown();

        /**
         * closing the sidebar
         */
        if (window.matchMedia('(max-width: 991px)').matches) {
          this.document.body.classList.remove('sidebar-open');
        }

      }
    });
  }

// In SidebarComponent (sidebar.component.ts)

ngOnInit(): void {
  this.menuItems = MENU;
   
  // 1. Force the 'closed'/'folded' state for desktop default
  // This class ('sidebar-folded') collapses the sidebar to only show icons.
  this.document.body.classList.add('sidebar-folded');
  
  // 2. Ensure the 'open' state is removed (for mobile viewports)
  this.document.body.classList.remove('sidebar-open');

  // 3. Initialize the hamburger icon toggle state
  // When the sidebar is folded, the toggler should typically be 'not-active'.
  // However, in your HTML, the class is 'active', so we will use toggle logic here:
  if (this.sidebarToggler) {
    this.sidebarToggler.nativeElement.classList.remove('active');
    this.sidebarToggler.nativeElement.classList.add('not-active');
  }
  

  // 4. Handle medium desktop icons (re-apply folding on resize)
  const desktopMedium = window.matchMedia('(max-width: 70px)');
  desktopMedium.addEventListener('change', () => this.iconSidebar(desktopMedium));
  this.iconSidebar(desktopMedium); 

    const apps = localStorage.getItem("roles");
  if (apps) {
    this.applications = JSON.parse(apps);
    console.log("User Applications:", this.applications);
  }
  }
hasAccess(appName: any): boolean {
  // alert("Checking access for app: " + appName);
  return this.applications.some(
    x => x.appname.trim().toLowerCase() === appName.trim().toLowerCase()
  );
}


  ngAfterViewInit() {
    // activate menu item
    new MetisMenu(this.sidebarMenu.nativeElement);
    
    this._activateMenuDropdown();
  }

  /**
   * Toggle sidebar on hamburger button click
   */
  desktopToggle:boolean = false;
  toggleSidebar(e: Event) {
    this.sidebarToggler.nativeElement.classList.toggle('active');
    this.sidebarToggler.nativeElement.classList.toggle('not-active');
    // console.log("Toggler", this.sidebarToggler.nativeElement.classList);
    // console.log("Clicked toggle", e);
    if (window.matchMedia('(min-width: 992px)').matches) {
      // console.log("Desktop toggle");
      this.desktopToggle = false;

      e.preventDefault();
      this.document.body.classList.toggle('sidebar-folded');
    } else if (window.matchMedia('(max-width: 991px)').matches) {
      // console.log("Mobile toggle");
      e.preventDefault();
      this.document.body.classList.toggle('sidebar-open');
    }
  }


  /**
   * Toggle settings-sidebar 
   */
  toggleSettingsSidebar(e: Event) {
    e.preventDefault();
    this.document.body.classList.toggle('settings-open');
  }


  /**
   * Open sidebar when hover (in folded folded state)
   */
  operSidebarFolded() {
    if (this.document.body.classList.contains('sidebar-folded')){
      this.document.body.classList.add("open-sidebar-folded");
    }
  }


  /**
   * Fold sidebar after mouse leave (in folded state)
   */
  closeSidebarFolded() {
    if (this.document.body.classList.contains('sidebar-folded')){
      this.document.body.classList.remove("open-sidebar-folded");
    }
  }

  /**
   * Sidebar-folded on desktop (min-width:992px and max-width: 1199px)
   */
  iconSidebar(mq: MediaQueryList) {
    if (mq.matches) {
      this.document.body.classList.add('open-sidebar-folded');
    } else {
      this.document.body.classList.remove('open-sidebar-folded');
    }
  }


  /**
   * Switching sidebar light/dark
   */
  onSidebarThemeChange(event: Event) {
    this.document.body.classList.remove('sidebar-light', 'sidebar-dark');
    this.document.body.classList.add((<HTMLInputElement>event.target).value);
    this.document.body.classList.remove('settings-open');
  }


  /**
   * Returns true or false if given menu item has child or not
   * @param item menuItem
   */
  hasItems(item: MenuItem) {
    console.log("item", item.subItems);
    return item.subItems !== undefined ? item.subItems.length > 0 : false;
  }


  /**
   * Reset the menus then hilight current active menu item
   */
  _activateMenuDropdown() {
    this.resetMenuItems();
    this.activateMenuItems();
  }


  /**
   * Resets the menus
   */
  resetMenuItems() {

    const links = document.getElementsByClassName('nav-link-ref');
    
    for (let i = 0; i < links.length; i++) {
      const menuItemEl = links[i];
      menuItemEl.classList.remove('mm-active');
      const parentEl = menuItemEl.parentElement;

      if (parentEl) {
          parentEl.classList.remove('mm-active');
          const parent2El = parentEl.parentElement;
          
          if (parent2El) {
            parent2El.classList.remove('mm-show');
          }

          const parent3El = parent2El?.parentElement;
          if (parent3El) {
            parent3El.classList.remove('mm-active');

            if (parent3El.classList.contains('side-nav-item')) {
              const firstAnchor = parent3El.querySelector('.side-nav-link-a-ref');

              if (firstAnchor) {
                firstAnchor.classList.remove('mm-active');
              }
            }

            const parent4El = parent3El.parentElement;
            if (parent4El) {
              parent4El.classList.remove('mm-show');

              const parent5El = parent4El.parentElement;
              if (parent5El) {
                parent5El.classList.remove('mm-active');
              }
            }
          }
      }
    }
  };


  /**
   * Toggles the menu items
   */
  activateMenuItems() {

    const links: any = document.getElementsByClassName('nav-link-ref');

    let menuItemEl = null;
    
    for (let i = 0; i < links.length; i++) {
      // tslint:disable-next-line: no-string-literal
        if (window.location.pathname === links[i]['pathname']) {
          
            menuItemEl = links[i];
            
            break;
        }
    }

    if (menuItemEl) {
        menuItemEl.classList.add('mm-active');
        const parentEl = menuItemEl.parentElement;

        if (parentEl) {
            parentEl.classList.add('mm-active');

            const parent2El = parentEl.parentElement;
            if (parent2El) {
                parent2El.classList.add('mm-show');
            }

            const parent3El = parent2El.parentElement;
            if (parent3El) {
                parent3El.classList.add('mm-active');

                if (parent3El.classList.contains('side-nav-item')) {
                    const firstAnchor = parent3El.querySelector('.side-nav-link-a-ref');

                    if (firstAnchor) {
                        firstAnchor.classList.add('mm-active');
                    }
                }

                const parent4El = parent3El.parentElement;
                if (parent4El) {
                    parent4El.classList.add('mm-show');

                    const parent5El = parent4El.parentElement;
                    if (parent5El) {
                        parent5El.classList.add('mm-active');
                    }
                }
            }
        }
    }
  };


toggleMore() {
  this.showAllItems = !this.showAllItems;
}



closeRightModal() {
  const modal = document.querySelector('.right-modal');
  if (modal) {
    modal.classList.add('closing');
    setTimeout(() => {
      this.showRightModal = false;
      this.selectedApp = null;
    }, 220); // Match animation duration
  }
}

openedSection: string | null = null;

showSubMenu(appName: string, clickEvent?: MouseEvent) {
  this.selectedApp = this.menuItems
  .filter(item => item.appName === appName && item.subItems)
  .filter((item, index, self) =>
     index === self.findIndex(t => t.label === item.label)
  );

  console.log("Selected App SubItems:", this.selectedApp);
  this.showRightModal = !this.showRightModal;

  setTimeout(() => {
    const modal = document.querySelector('.right-modal') as HTMLElement;
    if (!modal) return;

    const modalHeight = modal.offsetHeight;
    const windowHeight = window.innerHeight;

    let top = 100; // default fallback

    if (clickEvent) {
      top = clickEvent.clientY;
    }

    // If popup goes out of screen bottom → move up
    if (top + modalHeight > windowHeight) {
      top = windowHeight - modalHeight - 20; // 20px margin
    }

    // If popup goes above screen top → push down slightly
    if (top < 20) {
      top = 20;
    }

    this.popupPosition = {
      top: top + 'px',
      left: this.popupPosition.left // keep left unchanged
    };
  });
}
toggleSection(section: string) {
  if (this.openedSection === section) {
    this.openedSection = null;    // collapse
  } else {
    this.openedSection = section; // open
  }
}


openRightMenu(event: MouseEvent, item: any) {
  const element = event.currentTarget as HTMLElement;
  const rect = element.getBoundingClientRect();

  // First, position it next to the icon
  this.popupPosition = {
    top: rect.top + "px",
    left: rect.right + 10 + "px"
  };

  // Now open the submenu with auto-adjust
  this.showSubMenu(item.appName, event);
}

}