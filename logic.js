let filters = {
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    Saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    HueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    Grayscale: {
        value: 0,
        min: 0,
        max: 20,
        unit: "%"
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    Invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
}
const reset = document.getElementById("RESET")
const download = document.getElementById("DOWNLOADIMG")
const canvas = document.getElementById("image-canvas");
const imageinput = document.getElementById("chooseimage");
const canvasctx = canvas.getContext("2d");
const filtercontainer = document.getElementById("filtercontainer")
let file = null;
let image = null;
let images = new Image();

function createFilters(name, unit = "%", value, min, max) {
    const div = document.createElement("div")
    div.classList.add("range-function")
    const para = document.createElement("p")
    para.innerText = name;
    const input = document.createElement("input")
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    div.appendChild(para)
    div.appendChild(input)

    input.addEventListener("input", (event) => {
        filters[name].value = input.value;
        applyFilters();
    })

    return div
}

function createFiltersss() {
    Object.keys(filters).forEach(key => {
        const filterelement = createFilters(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max);
        filtercontainer.appendChild(filterelement);
    })
}
createFiltersss();
imageinput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const placeholder = document.querySelector(".no-image")
    placeholder.style.display = "none"
    canvas.style.display = "block"
    const src = URL.createObjectURL(file);
    images.onload = () => {
        canvas.width = images.width;
        canvas.height = images.height;
        canvasctx.drawImage(images, 0, 0);
        URL.revokeObjectURL(src);
    };
    images.src = src;
});


function applyFilters() {
    if (!images.src) return; // prevent empty canvas

    canvasctx.clearRect(0, 0, canvas.width, canvas.height);

    canvasctx.filter = `
      brightness(${filters.Brightness.value}${filters.Brightness.unit})
      contrast(${filters.Contrast.value}${filters.Contrast.unit})
      saturate(${filters.Saturation.value}${filters.Saturation.unit})
      hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
      blur(${filters.Blur.value}${filters.Blur.unit})
      grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
      sepia(${filters.Sepia.value}${filters.Sepia.unit})
      opacity(${filters.Opacity.value}${filters.Opacity.unit})
      invert(${filters.Invert.value}${filters.Invert.unit})
    `;

    canvasctx.drawImage(images, 0, 0);

    // Reset filter so future drawings don't break
    canvasctx.filter = "none";
}

reset.addEventListener("click", () => {
    filters = {
        Brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        Contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        Saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        HueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg"
        },
        Blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        Grayscale: {
            value: 0,
            min: 0,
            max: 20,
            unit: "%"
        },
        Sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        Opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        Invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        }
    }
    applyFilters();
    filtercontainer.innerHTML = "";
    createFiltersss();
})

download.addEventListener("click",()=>{
    const a = document.createElement("a")
    a.download = "edited-image.png";
    a.href = canvas.toDataURL();
    a.click()
})