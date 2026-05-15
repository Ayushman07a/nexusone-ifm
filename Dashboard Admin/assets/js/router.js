const buttons =
    document.querySelectorAll(
        '.sidebar-nav button'
    );

const appContent =
    document.getElementById(
        'app-content'
    );

buttons.forEach((button) => {

    button.addEventListener(
        'click',
        () => {

            const module =
                button.dataset.module;

            loadModule(module);
        }
    );
});

async function loadModule(module) {

    try {

        const htmlResponse =
            await fetch(
                `../dashboard_admin/modules/${module}/${module}.html`
            );

        const html =
            await htmlResponse.text();

        appContent.innerHTML = html;

        const cssId =
            `${module}-css`;

        if (!document.getElementById(cssId)) {

            const link =
                document.createElement('link');

            link.rel = 'stylesheet';

            link.href =
                `../dashboard_admin/modules/${module}/${module}.css`;

            link.id = cssId;

            document.head.appendChild(link);
        }

        const script =
            document.createElement('script');

        script.src =
            `../dashboard_admin/modules/${module}/${module}.js`;

        script.type = 'module';

        document.body.appendChild(script);

    } catch (error) {

        console.log(error);
    }
}

loadModule('dashboard');