import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { DestroyRef, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, distinctUntilChanged, map, shareReplay } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class AppStateService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly storageKey = 'angular-blog-theme';
  private readonly themeSubject = new BehaviorSubject<Theme>(this.getInitialTheme());

  // Estado centralizado: qualquer componente pode observar o tema sem passar props em cascata.
  readonly theme$ = this.themeSubject.asObservable().pipe(
    distinctUntilChanged(),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  readonly isDark$ = this.theme$.pipe(map((theme) => theme === 'dark'));

  constructor() {
    // A unica assinatura manual sincroniza estado da aplicacao com DOM/localStorage.
    // takeUntilDestroyed evita vazamentos se o service for destruido em outro contexto.
    this.theme$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((theme) => this.applyTheme(theme));
  }

  toggleTheme(): void {
    const nextTheme: Theme = this.themeSubject.value === 'dark' ? 'light' : 'dark';
    this.themeSubject.next(nextTheme);
  }

  private getInitialTheme(): Theme {
    if (!isPlatformBrowser(this.platformId)) {
      return 'light';
    }

    const storedTheme = localStorage.getItem(this.storageKey);

    if (storedTheme === 'light' || storedTheme === 'dark') {
      return storedTheme;
    }

    return this.document.defaultView?.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private applyTheme(theme: Theme): void {
    const root = this.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, theme);
    }
  }
}
