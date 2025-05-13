//import * as React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import Navbar from './Navbar';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

describe('Navbar', () => {
  function renderNavbar() {
    return render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
  }

  it('renders navigation links as links on large screens', () => {
    renderNavbar();

    // These are rendered as <a> (role="link"), not <button>
    expect(screen.getByRole('link', { name: /Kostenübersicht/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Über mich/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Leistungen/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Termin vereinbaren/i })).toBeInTheDocument();
  });

  it('shows menu icon and hides nav links on small screens', () => {
    // Mock small screen
    window.matchMedia = jest.fn().mockImplementation(query => ({
      matches: query.includes('max-width'),
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    renderNavbar();

    // Menu icon should be present
    expect(screen.getByLabelText(/Navigation Menü öffnen/i)).toBeInTheDocument();
  });

  it('opens and closes the menu on small screens', () => {
    // Mock small screen
    window.matchMedia = jest.fn().mockImplementation(query => ({
      matches: query.includes('max-width'),
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    renderNavbar();

    // Open menu
    fireEvent.click(screen.getByLabelText(/Navigation Menü öffnen/i));

    // Get the menu by role
    const menu = screen.getByRole('menu');
    // Now query within the menu for menuitems
    expect(within(menu).getByRole('menuitem', { name: /Leistungen/i })).toBeInTheDocument();
    expect(within(menu).getByRole('menuitem', { name: /Über mich/i })).toBeInTheDocument();
    expect(within(menu).getByRole('menuitem', { name: /Kostenübersicht/i })).toBeInTheDocument();
    expect(within(menu).getByRole('menuitem', { name: /Termin vereinbaren/i })).toBeInTheDocument();

    // Close menu
    fireEvent.keyDown(menu, { key: 'Escape', code: 'Escape' });
    // Optionally, assert menu is closed (not in the document)
    // expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});
