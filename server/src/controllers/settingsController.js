import Settings from '../models/Settings.js';

export const getSettings = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({});
    }

    res.json({
      success: true,
      settings,
    });
  } catch (err) {
    next(err);
  }
};

export const updateSettings = async (req, res, next) => {
  try {
    const {
      instituteName,
      tagline,
      logoUrl,
      primaryColor,
      secondaryColor,
      accentColor,
      bannerText,
      bannerActive,
      themeMode,
      contactPhone,
      contactEmail,
      address,
      workingHours,
      socialLinks,
    } = req.body;

    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings();
    }

    if (instituteName !== undefined) settings.instituteName = instituteName;
    if (tagline !== undefined) settings.tagline = tagline;
    if (logoUrl !== undefined) settings.logoUrl = logoUrl;
    if (primaryColor !== undefined) settings.primaryColor = primaryColor;
    if (secondaryColor !== undefined) settings.secondaryColor = secondaryColor;
    if (accentColor !== undefined) settings.accentColor = accentColor;
    if (bannerText !== undefined) settings.bannerText = bannerText;
    if (bannerActive !== undefined) settings.bannerActive = bannerActive;
    if (themeMode !== undefined) settings.themeMode = themeMode;
    if (contactPhone !== undefined) settings.contactPhone = contactPhone;
    if (contactEmail !== undefined) settings.contactEmail = contactEmail;
    if (address !== undefined) settings.address = address;
    if (workingHours !== undefined) settings.workingHours = workingHours;
    if (socialLinks !== undefined) settings.socialLinks = socialLinks;

    settings.updatedBy = req.user._id;

    await settings.save();

    res.json({
      success: true,
      message: 'Theme and institute settings updated successfully.',
      settings,
    });
  } catch (err) {
    next(err);
  }
};

