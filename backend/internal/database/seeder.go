package database

import (
	"log"

	"ecommerce-backend/internal/models"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

func SeedData(db *gorm.DB) {
	// Jika database masih berisi data lama (belum ada akun Kessoku Band), reset dan isi ulang katalog Kessoku Band
	var kbAdmin models.User
	if err := db.Where("email = ?", "admin@kessokuband.jp").First(&kbAdmin).Error; err != nil {
		log.Println("Seeder: Mengganti data katalog lama dengan katalog resmi Kessoku Band...")
		db.Exec("SET FOREIGN_KEY_CHECKS = 0")
		db.Where("1 = 1").Delete(&models.TransactionItem{})
		db.Where("1 = 1").Delete(&models.Transaction{})
		db.Where("1 = 1").Delete(&models.CartItem{})
		db.Where("1 = 1").Delete(&models.Product{})
		db.Where("1 = 1").Delete(&models.Category{})
		db.Where("1 = 1").Delete(&models.Slide{})
		db.Where("1 = 1").Delete(&models.User{})
		db.Exec("SET FOREIGN_KEY_CHECKS = 1")
	}

	// 1. Seed Users (Admin & Customer)
	var userCount int64
	db.Model(&models.User{}).Count(&userCount)
	if userCount == 0 {
		hashedPassword, _ := bcrypt.GenerateFromPassword([]byte("password123"), bcrypt.DefaultCost)
		users := []models.User{
			{
				Name:     "Seika Ijichi (STARRY Admin)",
				Email:    "admin@kessokuband.jp",
				Password: string(hashedPassword),
				Phone:    "081234567890",
				Address:  "Live House STARRY, Shimokitazawa, Setagaya, Tokyo",
				Role:     "admin",
			},
			{
				Name:     "Hitori Gotoh (Bocchi)",
				Email:    "bocchi@kessokuband.jp",
				Password: string(hashedPassword),
				Phone:    "089876543210",
				Address:  "Kanazawa-hakkei, Yokohama, Kanagawa",
				Role:     "user",
			},
		}
		db.Create(&users)
		log.Println("Seeder: Berhasil menambahkan akun demo Kessoku Band!")
	}

	// 2. Seed Slides
	var slideCount int64
	db.Model(&models.Slide{}).Count(&slideCount)
	if slideCount == 0 {
		slides := []models.Slide{
			{
				Title:    "KESSOKU BAND 1ST ALBUM // STARRY LIVE EDITION",
				ImageURL: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&auto=format&fit=crop&q=80",
				LinkURL:  "/products",
				OrderNum: 1,
				IsActive: true,
			},
			{
				Title:    "BOCCHI PINK HEAVYWEIGHT TOUR HOODIE DROP",
				ImageURL: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=1200&auto=format&fit=crop&q=80",
				LinkURL:  "/products",
				OrderNum: 2,
				IsActive: true,
			},
			{
				Title:    "SHIMOKITAZAWA STARRY SIGNATURE PICK & GEAR",
				ImageURL: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=1200&auto=format&fit=crop&q=80",
				LinkURL:  "/products",
				OrderNum: 3,
				IsActive: true,
			},
		}
		db.Create(&slides)
		log.Println("Seeder: Berhasil menambahkan slide Kessoku Band!")
	}

	// 3. Seed Categories
	var categoryCount int64
	db.Model(&models.Category{}).Count(&categoryCount)
	if categoryCount == 0 {
		categories := []models.Category{
			{
				Name:        "Apparel & Tees",
				Slug:        "apparel-tees",
				IconURL:     "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=200&auto=format&fit=crop&q=80",
				Description: "Heavyweight tour tees, oversized hoodies, and STARRY stagewear.",
			},
			{
				Name:        "Music & Vinyl",
				Slug:        "music-vinyl",
				IconURL:     "https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=200&auto=format&fit=crop&q=80",
				Description: "Limited vinyl LPs, cassette tapes, and Kessoku Band debut albums.",
			},
			{
				Name:        "Accessories & Picks",
				Slug:        "accessories-picks",
				IconURL:     "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=200&auto=format&fit=crop&q=80",
				Description: "Signature guitar picks, cable-tie wristbands, straps, and pins.",
			},
			{
				Name:        "Posters & Collectibles",
				Slug:        "posters-collectibles",
				IconURL:     "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200&auto=format&fit=crop&q=80",
				Description: "Live house posters, tour zines, drumsticks, and tote bundles.",
			},
		}
		db.Create(&categories)
		log.Println("Seeder: Berhasil menambahkan kategori Kessoku Band!")
	}

	// 4. Seed Products
	var productCount int64
	db.Model(&models.Product{}).Count(&productCount)
	if productCount == 0 {
		var catApparel, catMusic, catAcc, catPoster models.Category
		db.Where("slug = ?", "apparel-tees").First(&catApparel)
		db.Where("slug = ?", "music-vinyl").First(&catMusic)
		db.Where("slug = ?", "accessories-picks").First(&catAcc)
		db.Where("slug = ?", "posters-collectibles").First(&catPoster)

		products := []models.Product{
			{
				CategoryID:    catApparel.ID,
				Name:          "Kessoku Band Logo Heavyweight Tee (Black)",
				Slug:          "kessoku-band-logo-heavyweight-tee-black",
				Description:   "280gsm heavyweight 100% cotton boxy tee featuring the iconic Kessoku Band cable-tie emblem screenprinted on chest and Shimokitazawa STARRY tour dates on the back.",
				Price:         295000,
				DiscountPrice: 245000,
				Stock:         42,
				ImageURL:      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&auto=format&fit=crop&q=80",
				SoldCount:     318,
				Rating:        4.9,
				IsFlashSale:   true,
			},
			{
				CategoryID:    catApparel.ID,
				Name:          "Bocchi Pink Oversized Hoodie - STARRY Edition",
				Slug:          "bocchi-pink-oversized-hoodie-starry-edition",
				Description:   "420gsm French terry oversized hoodie in signature Bocchi Pink with distressed KESSOKU//BAND typography and custom woven STARRY neck tag.",
				Price:         599000,
				DiscountPrice: 499000,
				Stock:         8,
				ImageURL:      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80",
				SoldCount:     540,
				Rating:        5.0,
				IsFlashSale:   true,
			},
			{
				CategoryID:    catMusic.ID,
				Name:          "Kessoku Band 1st Full Album (Limited Vinyl LP)",
				Slug:          "kessoku-band-1st-full-album-limited-vinyl-lp",
				Description:   "180g double-gatefold LP pressing including Guitar, Loneliness and Blue Planet, That Band, and If I Could Be a Constellation. Includes lyric zine.",
				Price:         650000,
				DiscountPrice: 0,
				Stock:         18,
				ImageURL:      "https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=600&auto=format&fit=crop&q=80",
				SoldCount:     412,
				Rating:        5.0,
				IsFlashSale:   false,
			},
			{
				CategoryID:    catAcc.ID,
				Name:          "Signature Guitar Pick Set (Bocchi / Ryo / Kita / Nijika)",
				Slug:          "signature-guitar-pick-set-4-members",
				Description:   "Collector tin containing 4 custom 1.0mm Delrin guitar & bass picks in Bocchi Pink, Nijika Yellow, Ryo Cyan, and Kita Red.",
				Price:         125000,
				DiscountPrice: 95000,
				Stock:         65,
				ImageURL:      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&auto=format&fit=crop&q=80",
				SoldCount:     890,
				Rating:        4.9,
				IsFlashSale:   true,
			},
			{
				CategoryID:    catAcc.ID,
				Name:          "Industrial Cable-Tie Wristband Pack (4 Colors)",
				Slug:          "industrial-cable-tie-wristband-pack-4-colors",
				Description:   "Official Kessoku Band live house silicone & nylon cable-tie wristbands in Pink, Yellow, Cyan, and Red. Reusable snap-lock clasp.",
				Price:         89000,
				DiscountPrice: 0,
				Stock:         120,
				ImageURL:      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&auto=format&fit=crop&q=80",
				SoldCount:     1240,
				Rating:        4.8,
				IsFlashSale:   false,
			},
			{
				CategoryID:    catPoster.ID,
				Name:          "Shimokitazawa STARRY Live Tour Poster A2",
				Slug:          "shimokitazawa-starry-live-tour-poster-a2",
				Description:   "Thick 300gsm matte archival risograph-style A2 concert poster commemorating Kessoku Band's debut basement gig at STARRY.",
				Price:         165000,
				DiscountPrice: 135000,
				Stock:         6,
				ImageURL:      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80",
				SoldCount:     275,
				Rating:        4.9,
				IsFlashSale:   false,
			},
			{
				CategoryID:    catAcc.ID,
				Name:          "Ryo Yamada Bassist Enamel Pin & Keychain",
				Slug:          "ryo-yamada-bassist-enamel-pin-keychain",
				Description:   "Hard-enamel bass headstock lapel pin paired with a heavy acrylic Ryo Cyan motel keychain tag.",
				Price:         110000,
				DiscountPrice: 0,
				Stock:         34,
				ImageURL:      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
				SoldCount:     310,
				Rating:        4.8,
				IsFlashSale:   false,
			},
			{
				CategoryID:    catPoster.ID,
				Name:          "Nijika Dorito Drumstick & Tote Bag Bundle",
				Slug:          "nijika-dorito-drumstick-tote-bag-bundle",
				Description:   "14oz heavy canvas Shimokitazawa tote bag bundled with a pair of Nijika Yellow hickory 5A commemorative drumsticks.",
				Price:         320000,
				DiscountPrice: 279000,
				Stock:         19,
				ImageURL:      "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80",
				SoldCount:     195,
				Rating:        5.0,
				IsFlashSale:   true,
			},
			{
				CategoryID:    catApparel.ID,
				Name:          "Kita Aura Washed Vintage Band Cap (Red/Black)",
				Slug:          "kita-aura-washed-vintage-band-cap",
				Description:   "6-panel washed cotton dad cap with high-density KESSOKU embroidery in Kita Red and brass buckle strap.",
				Price:         185000,
				DiscountPrice: 0,
				Stock:         28,
				ImageURL:      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80",
				SoldCount:     260,
				Rating:        4.7,
				IsFlashSale:   false,
			},
			{
				CategoryID:    catMusic.ID,
				Name:          "Live at STARRY Basement Bootleg Cassette Tape",
				Slug:          "live-at-starry-basement-bootleg-cassette",
				Description:   "Limited-run transparent pink C60 cassette recording of Kessoku Band's typhoon night set, complete with J-card lyric insert.",
				Price:         175000,
				DiscountPrice: 0,
				Stock:         0,
				ImageURL:      "https://images.unsplash.com/photo-1594623930572-300a3011d9ae?w=600&auto=format&fit=crop&q=80",
				SoldCount:     500,
				Rating:        5.0,
				IsFlashSale:   false,
			},
		}
		db.Create(&products)
		log.Println("Seeder: Berhasil menambahkan 10 produk resmi Kessoku Band!")
	}
}
