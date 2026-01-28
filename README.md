# AVKSON Lifescience - Blazor WebAssembly

## Complete .NET Migration from React

This is a Blazor WebAssembly version of the AVKSON Lifescience website, migrated from React + TypeScript.

## Prerequisites

- .NET 8.0 SDK or later
- Download from: https://dotnet.microsoft.com/download

## How to Run

```bash
cd AvksonLifescience
dotnet restore
dotnet run
```

The application will start at `https://localhost:5001` or `http://localhost:5000`

## Project Structure

```
AvksonLifescience/
├── Pages/              # Razor pages (Home, About, Contact, etc.)
├── Shared/             # Shared components (Header, Footer, Layout)
├── wwwroot/            # Static files (CSS, images, favicon)
├── Program.cs          # Application entry point
├── App.razor           # Root component with routing
└── _Imports.razor      # Global using statements
```

## Pages Included

- ✅ Home (/)
- ✅ About (/about)
- ✅ Products (/products)
- ✅ Quality (/quality)
- ✅ Technical Support (/technical-support)
- ✅ Contact (/contact)

## Features

- Pure .NET solution (no Node.js required)
- Blazor WebAssembly (runs in browser)
- Responsive design
- Contact form with C# code-behind
- Navigation routing
- ISO 9001:2015 branding

## Build for Production

```bash
dotnet publish -c Release
```

Output will be in `bin/Release/net8.0/publish/wwwroot/`

## Deploy

The published files can be deployed to:
- Azure Static Web Apps
- IIS
- Azure App Service
- Any static file hosting

## Next Steps for Your Team

This is a **foundation/starter** Blazor project. Your team needs to:

1. Install .NET SDK
2. Enhance UI components with Blazor component libraries (e.g., MudBlazor, Radzen)
3. Add backend API if needed (ASP.NET Core Web API)
4. Implement form validation
5. Add database integration
6. Enhance styling to match original design exactly
7. Add animations and interactions

## Migration Status

✅ Basic structure created
✅ All pages created
✅ Header and Footer components
✅ Navigation routing
✅ Contact form with C# code-behind
✅ Responsive CSS
⚠️ Advanced UI components need manual recreation
⚠️ Complex interactions need C# implementation
⚠️ Styling needs refinement

## Comparison

**React Version:**
- 101 files, 14,749 lines
- Node.js + npm required
- TypeScript + JSX
- Tailwind CSS + shadcn/ui

**Blazor Version:**
- 12 core files created
- Only .NET SDK required
- C# + Razor syntax
- Custom CSS (can add Tailwind or component libraries)

## Support

For questions, contact your development team lead.
