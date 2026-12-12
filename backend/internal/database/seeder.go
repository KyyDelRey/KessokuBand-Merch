package database

import (
	"fmt"
	"log"

	"ecommerce-backend/internal/models"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

// CatalogMigration records completed seeds independently from editable accounts.
type CatalogMigration struct {
	Key string `gorm:"primaryKey;size:100"`
}

func SeedData(db *gorm.DB) {
	if err := db.AutoMigrate(&CatalogMigration{}); err != nil {
		log.Fatal(err)
	}
	err := db.Transaction(func(tx *gorm.DB) error {
		const version = "crayon-case-catalog-v1"
		var count int64
		if err := tx.Model(&CatalogMigration{}).Where("`key` = ?", version).Count(&count).Error; err != nil {
			return err
		}
		if count > 0 {
			return nil
		}
		// Keep historical order references; only the public catalog is replaced.
		if err := tx.Model(&models.Product{}).Where("1 = 1").Update("archived", true).Error; err != nil {
			return err
		}
		if err := tx.Model(&models.Category{}).Where("1 = 1").Update("archived", true).Error; err != nil {
			return err
		}
		if err := tx.Where("product_id IN (?)", tx.Model(&models.Product{}).Select("id").Where("archived = ?", true)).Delete(&models.CartItem{}).Error; err != nil {
			return err
		}
		if err := tx.Where("1 = 1").Delete(&models.Slide{}).Error; err != nil {
			return err
		}
		categories := []models.Category{
			{Name: "Apparel & Tees", Slug: "apparel-tees", IconURL: "/images/merch/blackshirt-front.jpg", Description: "Official Crayon Case graphic tees, front and back artwork."},
			{Name: "Music & Physical", Slug: "music-physical", IconURL: "/images/merch/Cassette-Digital-Album.jpg", Description: "Crayon Case cassette, digital album bundles and compact discs."},
			{Name: "Accessories", Slug: "accessories", IconURL: "/images/merch/keychain-1.jpg", Description: "Crayon Case accessories for your everyday rotation."},
			{Name: "Collectibles & Print", Slug: "collectibles-print", IconURL: "/images/merch/Postcard-1.jpg", Description: "Exclusive Crayon Case postcards and die-cut stickers."},
		}
		for i := range categories {
			var existing models.Category
			if err := tx.Where("slug = ?", categories[i].Slug).Limit(1).Find(&existing).Error; err != nil {
				return err
			}
			categories[i].ID = existing.ID
			categories[i].CreatedAt = existing.CreatedAt
			if err := tx.Save(&categories[i]).Error; err != nil {
				return err
			}
		}
		products := []models.Product{
			{CategoryID: categories[0].ID, Name: "Crayon Case — Black Graphic Tee (Front & Back)", Slug: "crayon-case-black-graphic-tee", Description: "Official black Crayon Case graphic tee with front and back artwork. View both prints in the gallery.", Price: 250000, DiscountPrice: 225000, Stock: 40, ImageURL: "/images/merch/blackshirt-front.jpg", Images: []string{"/images/merch/blackshirt-back.jpg"}, IsFlashSale: true},
			{CategoryID: categories[0].ID, Name: "Crayon Case — White Graphic Tee (Front & Back)", Slug: "crayon-case-white-graphic-tee", Description: "Official white Crayon Case graphic tee featuring front and back artwork.", Price: 250000, Stock: 35, ImageURL: "/images/merch/whiteshirt-front.jpg", Images: []string{"/images/merch/whiteshirt-back.jpg"}},
			{CategoryID: categories[1].ID, Name: "Crayon Case — Cassette Tape + Digital Album Bundle", Slug: "crayon-case-cassette-digital-album", Description: "A physical Crayon Case cassette paired with the digital album. Explore the packaging in the gallery.", Price: 150000, Stock: 25, ImageURL: "/images/merch/Cassette-Digital-Album.jpg", Images: []string{"/images/merch/Cassette-Digital-Album-2.jpg", "/images/merch/Cassette-Digital-Album-3.jpg", "/images/merch/Cassette-Digital-Album-4.jpg"}},
			{CategoryID: categories[1].ID, Name: "Crayon Case — Official Compact Disc (CD) Edition", Slug: "crayon-case-compact-disc", Description: "The official Crayon Case CD edition. Discover the disc, artwork and packaging through all five photos.", Price: 125000, Stock: 30, ImageURL: "/images/merch/Compact-Disc.jpg", Images: []string{"/images/merch/Compact-Disc-2.jpg", "/images/merch/Compact-Disc-3.jpg", "/images/merch/Compact-Disc-4.jpg", "/images/merch/Compact-Disc-5.jpg"}},
			{CategoryID: categories[2].ID, Name: "Crayon Case — Acrylic Keychain", Slug: "crayon-case-acrylic-keychain", Description: "Official Crayon Case acrylic keychain. A little piece of the band for your keys or bag.", Price: 35000, Stock: 60, ImageURL: "/images/merch/keychain-1.jpg", Images: []string{"/images/merch/keychain-2.jpg"}},
			{CategoryID: categories[3].ID, Name: "Crayon Case — Exclusive Art Postcard Set", Slug: "crayon-case-art-postcard-set", Description: "Exclusive Crayon Case art postcards for your collection, wall or a handwritten note.", Price: 45000, Stock: 40, ImageURL: "/images/merch/Postcard-1.jpg", Images: []string{"/images/merch/Postcard-2.jpg"}},
			{CategoryID: categories[3].ID, Name: "Crayon Case — Die-Cut Sticker Pack", Slug: "crayon-case-sticker-pack", Description: "Crayon Case die-cut stickers to make your everyday essentials your own.", Price: 25000, Stock: 80, ImageURL: "/images/merch/stiker.jpg", Images: []string{}},
		}
		if err := tx.Create(&products).Error; err != nil {
			return err
		}
		slides := []models.Slide{
			{Title: "CRAYON CASE // LIMITED PHYSICAL & APPAREL DROP", ImageURL: "/images/merch/blackshirt-front.jpg", LinkURL: "/products", OrderNum: 1, IsActive: true},
			{Title: "CRAYON CASE // CASSETTE + DIGITAL ALBUM", ImageURL: "/images/merch/Cassette-Digital-Album.jpg", LinkURL: fmt.Sprintf("/products/%d", products[2].ID), OrderNum: 2, IsActive: true},
			{Title: "CRAYON CASE // ART & COLLECTIBLES", ImageURL: "/images/merch/Postcard-1.jpg", LinkURL: fmt.Sprintf("/products/%d", products[5].ID), OrderNum: 3, IsActive: true},
		}
		if err := tx.Create(&slides).Error; err != nil {
			return err
		}
		for _, account := range []struct{ email, name, role string }{{"admin@crayoncase.id", "Crayon Case Admin", "admin"}, {"demo@crayoncase.id", "Crayon Case Crew", "user"}} {
			var user models.User
			if err := tx.Where("email = ?", account.email).Limit(1).Find(&user).Error; err != nil {
				return err
			}
			if user.ID == 0 {
				// Rename the original demo identity without changing its ID or password.
				if err := tx.Where("email LIKE ? AND role = ?", "%@kessokuband.jp", account.role).Order("id").Limit(1).Find(&user).Error; err != nil {
					return err
				}
			}
			if user.ID == 0 {
				hash, err := bcrypt.GenerateFromPassword([]byte("password123"), bcrypt.DefaultCost)
				if err != nil {
					return err
				}
				user.Password = string(hash)
			}
			user.Name, user.Email, user.Role, user.Address = account.name, account.email, account.role, "Crayon Case Merch Division, Indonesia"
			if err := tx.Save(&user).Error; err != nil {
				return err
			}
		}
		return tx.Create(&CatalogMigration{Key: version}).Error
	})
	if err != nil {
		log.Fatalf("Crayon Case catalog migration failed: %v", err)
	}
	log.Println("CRAYON CASE // official merch catalog ready")
}
